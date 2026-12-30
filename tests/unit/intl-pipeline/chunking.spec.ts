/**
 * Chunking Tests -- CONCURRENCY-SPEC.md Part 2
 *
 * Validates byte-size-aware chunking for JSON and incremental sections.
 * MAX_CHUNK_BYTES is imported from constants.ts; assertions stay parametric so
 * the tests survive future budget adjustments.
 *
 * Tests with stubs will throw until real implementations are wired in.
 */

import { expect, test } from "@playwright/test"

import {
  MAX_CHUNK_BYTES,
  MAX_CONTEXT_BYTES,
} from "../../../src/scripts/intl-pipeline/constants"
import {
  batchSections,
  sectionWireBytes,
} from "../../../src/scripts/intl-pipeline/lib/llm/incremental-translate"
// ---------------------------------------------------------------------------
// Imports -- real for implemented modules, stubs for pending
// ---------------------------------------------------------------------------
import {
  chunkJson,
  mergeJsonBatches as mergeJsonChunks,
} from "../../../src/scripts/intl-pipeline/lib/llm/json-batcher"

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function makeJsonWithKeys(count: number, valueSize: number): string {
  const obj: Record<string, string> = {}
  for (let i = 0; i < count; i++) {
    obj[`key-${String(i).padStart(3, "0")}`] = "x".repeat(valueSize)
  }
  return JSON.stringify(obj, null, 2)
}

function byteSize(s: string): number {
  return Buffer.byteLength(s, "utf-8")
}

// ===================================================================
// PART 2A: JSON Chunking -- byte-size-aware (Spec lines 75-94)
// ===================================================================

test.describe("JSON chunking (byte-size-aware)", () => {
  test("file under 64KB produces 1 chunk", () => {
    const small = makeJsonWithKeys(10, 100)
    expect(byteSize(small)).toBeLessThan(MAX_CHUNK_BYTES)
    const chunks = chunkJson(small)
    expect(chunks).toHaveLength(1)
  })

  test("50 keys averaging 2KB each (~100KB) splits into multiple chunks within budget", () => {
    const large = makeJsonWithKeys(50, 2000)
    expect(byteSize(large)).toBeGreaterThan(MAX_CHUNK_BYTES)
    const chunks = chunkJson(large)
    expect(chunks.length).toBeGreaterThan(1)
    for (const chunk of chunks) {
      expect(byteSize(chunk)).toBeLessThanOrEqual(MAX_CHUNK_BYTES + 1024)
    }
  })

  test("3 keys with one 200KB value produces 3 chunks (1 per key)", () => {
    const obj: Record<string, string> = {
      small1: "short value",
      huge: "x".repeat(200_000),
      small2: "another short value",
    }
    const json = JSON.stringify(obj, null, 2)
    const chunks = chunkJson(json)
    expect(chunks).toHaveLength(3)
  })

  test("single key exceeding budget produces 1 chunk (minimum guarantee)", () => {
    const obj = { "only-key": "x".repeat(100_000) }
    const json = JSON.stringify(obj, null, 2)
    const chunks = chunkJson(json)
    expect(chunks).toHaveLength(1)
  })

  test("key order preserved across chunks", () => {
    const keys = Array.from(
      { length: 30 },
      (_, i) => `key-${String(i).padStart(2, "0")}`
    )
    const obj: Record<string, string> = {}
    for (const k of keys) {
      obj[k] = "x".repeat(3000)
    }
    const json = JSON.stringify(obj, null, 2)
    const chunks = chunkJson(json)
    expect(chunks.length).toBeGreaterThan(1)

    const allKeys: string[] = []
    for (const chunk of chunks) {
      allKeys.push(...Object.keys(JSON.parse(chunk)))
    }
    expect(allKeys).toEqual(keys)
  })

  test("merged output matches original structure", () => {
    const obj: Record<string, string> = {}
    for (let i = 0; i < 40; i++) {
      obj[`key-${i}`] = `value-${i}-${"padding".repeat(500)}`
    }
    const json = JSON.stringify(obj, null, 2)
    const chunks = chunkJson(json)
    expect(chunks.length).toBeGreaterThan(1)

    const merged = mergeJsonChunks(chunks)
    expect(JSON.parse(merged)).toEqual(JSON.parse(json))
  })

  test("nested objects measured as one unit", () => {
    const obj: Record<string, unknown> = {
      simple: "x".repeat(20_000),
      nested: {
        a: "x".repeat(40_000),
        b: "y".repeat(40_000),
      },
      another: "y".repeat(20_000),
    }
    const json = JSON.stringify(obj, null, 2)
    // Total: ~120KB. "nested" alone is ~80KB (one unit, exceeds budget)
    // Should split into at least 2 chunks
    const chunks = chunkJson(json)
    expect(chunks.length).toBeGreaterThanOrEqual(2)
  })

  test("empty JSON object produces 1 chunk", () => {
    const chunks = chunkJson("{}")
    expect(chunks).toHaveLength(1)
  })

  test("file at exactly 64KB produces 1 chunk (boundary)", () => {
    let obj: Record<string, string> = { a: "" }
    let json = JSON.stringify(obj, null, 2)
    const padding = MAX_CHUNK_BYTES - byteSize(json)
    obj = { a: "x".repeat(Math.max(0, padding - 10)) }
    json = JSON.stringify(obj, null, 2)
    expect(byteSize(json)).toBeLessThanOrEqual(MAX_CHUNK_BYTES)
    const chunks = chunkJson(json)
    expect(chunks).toHaveLength(1)
  })

  test("CJK values chunk by byte size, not character count", () => {
    // Korean chars are 3 bytes each in UTF-8
    const koreanValue = "\uD55C".repeat(22_000) // ~66KB in UTF-8
    const obj = { "ko-text": koreanValue }
    const json = JSON.stringify(obj, null, 2)
    expect(byteSize(json)).toBeGreaterThan(MAX_CHUNK_BYTES)
    // Single key: minimum guarantee still produces 1 chunk
    const chunks = chunkJson(json)
    expect(chunks).toHaveLength(1)
  })
})

// ===================================================================
// PART 2C: Incremental Section Batching (Spec lines 115-126)
// ===================================================================

test.describe("Incremental section batching (byte-size-aware)", () => {
  test("5 small sections (total 10KB) produce 1 batch", () => {
    const sections = Array.from({ length: 5 }, (_, i) => ({
      id: `section-${i}`,
      content: "x".repeat(2000),
      action: "TRANSLATE" as const,
    }))
    const batches = batchSections(sections)
    expect(batches).toHaveLength(1)
  })

  test("3 large sections (total 200KB) produce multiple batches", () => {
    const sections = Array.from({ length: 3 }, (_, i) => ({
      id: `section-${i}`,
      content: "x".repeat(70_000),
      action: "TRANSLATE" as const,
    }))
    const batches = batchSections(sections)
    expect(batches.length).toBeGreaterThan(1)
  })

  test("CONTEXT sections included in each batch", () => {
    const sections = [
      {
        id: "ctx-1",
        content: "Context for quality.",
        action: "CONTEXT" as const,
      },
      { id: "tr-1", content: "x".repeat(40_000), action: "TRANSLATE" as const },
      { id: "tr-2", content: "x".repeat(40_000), action: "TRANSLATE" as const },
    ]
    const batches = batchSections(sections)
    expect(batches.length).toBeGreaterThan(1)
    for (const batch of batches) {
      expect(batch.some((s) => s.action === "CONTEXT")).toBe(true)
    }
  })

  test("all TRANSLATE sections present across batches", () => {
    const translateIds = ["a", "b", "c", "d", "e"]
    const sections = translateIds.map((id) => ({
      id,
      content: "x".repeat(20_000),
      action: "TRANSLATE" as const,
    }))
    const batches = batchSections(sections)
    const allIds = batches.flatMap((b) =>
      b.filter((s) => s.action === "TRANSLATE").map((s) => s.id)
    )
    expect(allIds.sort()).toEqual(translateIds.sort())
  })

  test("single oversized TRANSLATE section gets its own batch", () => {
    const sections = [
      { id: "small", content: "short", action: "TRANSLATE" as const },
      {
        id: "huge",
        content: "x".repeat(100_000),
        action: "TRANSLATE" as const,
      },
      { id: "small2", content: "also short", action: "TRANSLATE" as const },
    ]
    const batches = batchSections(sections)
    const hugeBatch = batches.find((b) =>
      b.some((s) => s.id === "huge" && s.action === "TRANSLATE")
    )
    expect(hugeBatch).toBeDefined()
    expect(hugeBatch!.filter((s) => s.action === "TRANSLATE")).toHaveLength(1)
  })

  test("all CONTEXT, no TRANSLATE produces 0 batches", () => {
    const sections = [
      { id: "ctx-1", content: "context only", action: "CONTEXT" as const },
      { id: "ctx-2", content: "more context", action: "CONTEXT" as const },
    ]
    const batches = batchSections(sections)
    expect(batches).toHaveLength(0)
  })

  test("single small TRANSLATE section produces 1 batch", () => {
    const sections = [
      { id: "only", content: "short text", action: "TRANSLATE" as const },
    ]
    const batches = batchSections(sections)
    expect(batches).toHaveLength(1)
  })

  test("TRANSLATE budget is independent of CONTEXT size", () => {
    const sections = [
      {
        id: "big-ctx",
        content: "x".repeat(50_000),
        action: "CONTEXT" as const,
      },
      { id: "tr-1", content: "x".repeat(20_000), action: "TRANSLATE" as const },
      { id: "tr-2", content: "x".repeat(20_000), action: "TRANSLATE" as const },
    ]
    // 40KB of TRANSLATE over a 32KB budget -> 2 batches, regardless of context
    expect(batchSections(sections)).toHaveLength(2)
  })

  test("oversized CONTEXT does not collapse into one batch per section", () => {
    // Regression: run 31149083965 (2026-08-07). 89KB of CONTEXT made
    // translateBudget = max(32768 - 89513, 1) = 1 byte, so each of 488 changed
    // sections became its own full-context call -- 11,712 calls, $1,108.
    const sections = [
      ...Array.from({ length: 744 }, (_, i) => ({
        id: `ctx-${i}`,
        content: "x".repeat(120),
        action: "CONTEXT" as const,
      })),
      ...Array.from({ length: 488 }, (_, i) => ({
        id: `tr-${i}`,
        content: "x".repeat(87),
        action: "TRANSLATE" as const,
      })),
    ]
    const batches = batchSections(sections)
    // Batching splits on wire bytes (content plus <SECTION> envelope), which is
    // what the prompt actually costs.
    const translateBytes = sections
      .filter((s) => s.action === "TRANSLATE")
      .reduce((sum, s) => sum + sectionWireBytes(s), 0)
    expect(batches).toHaveLength(Math.ceil(translateBytes / MAX_CHUNK_BYTES))
    expect(batches.length).toBeLessThan(10)
  })

  test("per-batch CONTEXT stays within MAX_CONTEXT_BYTES", () => {
    const sections = [
      ...Array.from({ length: 200 }, (_, i) => ({
        id: `ctx-${i}`,
        content: "x".repeat(500),
        action: "CONTEXT" as const,
      })),
      ...Array.from({ length: 20 }, (_, i) => ({
        id: `tr-${i}`,
        content: "x".repeat(5_000),
        action: "TRANSLATE" as const,
      })),
    ]
    const batches = batchSections(sections)
    expect(batches.length).toBeGreaterThan(1)
    for (const batch of batches) {
      const contextBytes = batch
        .filter((s) => s.action === "CONTEXT")
        .reduce((sum, s) => sum + Buffer.byteLength(s.content, "utf-8"), 0)
      expect(contextBytes).toBeLessThanOrEqual(MAX_CONTEXT_BYTES)
    }
  })

  test("CONTEXT nearest the batch's TRANSLATE sections is the context kept", () => {
    const sections = [
      { id: "ctx-far", content: "f".repeat(6_000), action: "CONTEXT" as const },
      {
        id: "ctx-near",
        content: "n".repeat(6_000),
        action: "CONTEXT" as const,
      },
      { id: "tr-1", content: "t".repeat(100), action: "TRANSLATE" as const },
    ]
    // Both together exceed the 8KB per-batch cap; the neighbour wins.
    const [batch] = batchSections(sections)
    expect(batch.map((s) => s.id)).toEqual(["ctx-near", "tr-1"])
  })
})
