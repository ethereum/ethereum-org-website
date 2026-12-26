/**
 * Defects from the 2026-12-01 runs (PRs #20029, #20043): a localized MDN link
 * forcing a full retranslation, headings reverting to English, a new
 * frontmatter field shipped in English, a duplicated glossary link failing the
 * gate, one bad JSON key discarding a whole file, and `exclude_path` ignored.
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import {
  findStructuralRegressions,
  getLlmSectionIds,
  pipeline,
} from "@/scripts/intl-pipeline"
import {
  getExcludedReason,
  getUserExcludedReason,
} from "@/scripts/intl-pipeline/config"
import { _testOnly } from "@/scripts/intl-pipeline/intl-sanitizer"
import {
  englishSubset,
  GateError,
  type GateResult,
  gateWithRerequest,
  mergeKeys,
  rerequestableKeys,
} from "@/scripts/intl-pipeline/lib/gates"
import {
  branchExists,
  deleteBranch,
} from "@/scripts/intl-pipeline/lib/github/branches"
import { findOpenPR } from "@/scripts/intl-pipeline/lib/github/pull-requests"
import { RunFuseExceededError } from "@/scripts/intl-pipeline/lib/llm/cost-meter"
import { verifyJson } from "@/scripts/intl-pipeline/lib/verify-structure"
import { restoreUnchangedHeadings } from "@/scripts/intl-pipeline/pipeline"

const { unwrapSurplusInternalLinks } = _testOnly

test.describe("localized MDN links", () => {
  const mdn = (locale: string) =>
    `[\`??\`](https://developer.mozilla.org/${locale}/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)`
  const en = (extra: string) =>
    `## Intro {#intro}\n\nUse ${mdn("en-US")}. ${extra}\n`
  const loc = (link: string, extra: string) =>
    `## Einleitung {#intro}\n\nNutze ${link}. ${extra}\n`

  test("a locale's MDN copy of an English MDN link is not a regression", () => {
    const out = findStructuralRegressions(
      en("Old."),
      loc(mdn("en-US"), "Alt."),
      en("New."),
      loc(mdn("ru"), "Neu.")
    )
    expect(out).toEqual([])
  })

  test("a dropped MDN link still is", () => {
    const out = findStructuralRegressions(
      en("Old."),
      loc(mdn("en-US"), "Alt."),
      en("New."),
      loc("`??`", "Neu.")
    )
    expect(out.map((r) => r.kind)).toEqual(["href"])
  })

  test("an MDN URL without a locale segment is left alone", () => {
    const bare = "https://developer.mozilla.org/docs/Web/API"
    const out = findStructuralRegressions(
      `## A {#a}\n\n[x](${bare}) Old.\n`,
      `## B {#a}\n\n[x](${bare}) Alt.\n`,
      `## A {#a}\n\n[x](${bare}) New.\n`,
      `## B {#a}\n\n[x](https://developer.mozilla.org/en-US/docs/Web/API) Neu.\n`
    )
    expect(out.map((r) => r.kind)).toEqual(["href", "href"])
  })
})

test.describe("headings English left unchanged", () => {
  const enA =
    "## Introduction {#intro}\n\nOld body.\n\n## Usage {#usage}\n\nSame.\n"
  const enB =
    "## Introduction {#intro}\n\nNew body.\n\n## Usage {#usage}\n\nSame.\n"
  const locA =
    "## Úvod {#intro}\n\nStarý text.\n\n## Použití {#usage}\n\nStejné.\n"

  test("a retranslated section that echoes the English heading keeps the locale's", () => {
    // The model returns the heading attribute it was given, in English
    const out = pipeline(
      enA,
      enB,
      locA,
      "markdown",
      () => "## Introduction {#intro}\n\nNový text."
    )
    expect(out).toContain("## Úvod {#intro}")
    expect(out).toContain("Nový text.")
    expect(out).not.toContain("Introduction")
  })

  test("a heading English changed takes the new translation", () => {
    const enB2 = enB.replace("Introduction", "Getting started")
    const out = restoreUnchangedHeadings(
      enA,
      enB2,
      locA,
      locA.replace("Úvod", "Getting started")
    )
    expect(out).toContain("## Getting started {#intro}")
  })

  test("only the text changes, never the anchor", () => {
    const a = "## The `{#x}` syntax {#syntax}\n\nOld.\n"
    const b = "## The `{#x}` syntax {#syntax}\n\nNew.\n"
    const loc = "## Die `{#x}` Syntax {#syntax}\n\nAlt.\n"
    const merged = "## The `{#x}` syntax {#syntax}\n\nNeu.\n"
    expect(restoreUnchangedHeadings(a, b, loc, merged)).toBe(
      "## Die `{#x}` Syntax {#syntax}\n\nNeu.\n"
    )
  })

  test("a locale heading in an English wording is not restored", () => {
    const a = "## Intro {#intro}\n\nOld.\n\n## Introduction {#more}\n\nX.\n"
    const b = a.replace("Old.", "New.")
    const loc =
      "## Introduction {#intro}\n\nAlt.\n\n## Einleitung {#more}\n\nX.\n"
    const merged = loc.replace("## Introduction {#intro}", "## Intro {#intro}")
    expect(restoreUnchangedHeadings(a, b, loc, merged)).toBe(merged)
  })

  test("a locale heading that was English all along is left English", () => {
    const loc = locA.replace("Úvod", "Introduction")
    expect(restoreUnchangedHeadings(enA, enB, loc, loc)).toBe(loc)
  })
})

test.describe("a frontmatter field English added", () => {
  const body = "\n## Section {#sec}\n\nBody.\n"
  const enA = `---\ntitle: "Prediction markets"\n---\n${body}`
  const enB = `---\ntitle: "Prediction markets"\ndescription: "What are prediction markets?"\n---\n${body}`
  const locA = `---\ntitle: "Prognosemärkte"\n---\n${body}`

  test("is routed to the model even when nothing else changed", () => {
    expect(getLlmSectionIds(enA, enB, "markdown")).toEqual([
      "frontmatter:description",
    ])
  })

  test("is written with the translation", () => {
    const out = pipeline(enA, enB, locA, "markdown", (id, text) =>
      id === "frontmatter:description" ? "Was sind Prognosemärkte?" : text
    )
    expect(out).toContain('description: "Was sind Prognosemärkte?"')
  })

  test("is translated alongside other changes too", () => {
    const enB2 = enB.replace("Body.", "New body.")
    const sent: string[] = []
    const out = pipeline(enA, enB2, locA, "markdown", (id, text) => {
      sent.push(id)
      return id === "frontmatter:description"
        ? "Was sind Prognosemärkte?"
        : text
    })
    expect(sent).toContain("frontmatter:description")
    expect(out).toContain('description: "Was sind Prognosemärkte?"')
  })

  test("an inert field English added is still copied as is", () => {
    const enB2 = `---\ntitle: "Prediction markets"\ntemplate: use-cases\n---\n${body}`
    expect(getLlmSectionIds(enA, enB2, "markdown")).toEqual([])
    expect(pipeline(enA, enB2, locA, "markdown", () => "x")).toContain(
      "template: use-cases"
    )
  })
})

test.describe("surplus internal links", () => {
  const en =
    "Wallets can let someone else pay your [gas](/glossary/#gas).\n\nLater text about fees.\n"

  test("a second copy of a link English has once is unwrapped", () => {
    const tr =
      "錢包可以讓別人替你支付[燃料](/glossary/#gas)。\n\n後面關於[燃料](/glossary/#gas)費用的文字。\n"
    const { content, fixCount } = unwrapSurplusInternalLinks(tr, en)
    expect(fixCount).toBe(1)
    expect(content).toBe(
      "錢包可以讓別人替你支付[燃料](/glossary/#gas)。\n\n後面關於燃料費用的文字。\n"
    )
  })

  test("the copy kept is the one in English's link order", () => {
    const enSeq =
      "[A](/a/) then pay your [gas](/glossary/#gas), then [B](/b/).\n"
    const tr =
      "[燃料](/glossary/#gas)：[A](/a/)，支付[燃料](/glossary/#gas)，[B](/b/)。\n"
    expect(unwrapSurplusInternalLinks(tr, enSeq).content).toBe(
      "燃料：[A](/a/)，支付[燃料](/glossary/#gas)，[B](/b/)。\n"
    )
  })

  test("a copy the gate does not count as surplus is kept", () => {
    // English: an image and a link to /x/ (gate counts 2); the translation
    // dropped the image and links /x/ twice (gate counts 2, passes)
    const enImg = "![d](/x/)\n\n[a](/x/)\n"
    const tr = "[a](/x/)\n\n[b](/x/)\n"
    expect(unwrapSurplusInternalLinks(tr, enImg).fixCount).toBe(0)
  })

  test("a copy in inline code or frontmatter never counts", () => {
    const enOne = "Write [x](/a/) to link.\n"
    expect(
      unwrapSurplusInternalLinks("Write `[x](/a/)` like [x](/a/).\n", enOne)
        .fixCount
    ).toBe(0)
    expect(
      unwrapSurplusInternalLinks(
        '---\ndescription: "[x](/a/)"\n---\nWrite [x](/a/).\n',
        enOne
      ).fixCount
    ).toBe(0)
  })

  test("a commented-out copy never counts, and image-in-link labels are not links", () => {
    const enOne = "[a](/x/)\n"
    expect(
      unwrapSurplusInternalLinks("<!-- [a](/x/) -->\n[a](/x/)\n", enOne)
        .fixCount
    ).toBe(0)
    const tr = "[![a](/i.png)](/y/) and [b](/x/) [c](/x/)\n"
    expect(unwrapSurplusInternalLinks(tr, "[b](/x/)\n").content).toBe(
      "[![a](/i.png)](/y/) and [b](/x/) c\n"
    )
  })

  test("links English lacks, fences and images are not touched", () => {
    const tr =
      "[a](/x/) [b](/x/) ![i](/glossary/#gas)\n\n```md\n[燃料](/glossary/#gas)\n```\n"
    expect(unwrapSurplusInternalLinks(tr, en).fixCount).toBe(0)
  })
})

test.describe("rerequestableKeys", () => {
  test("names the keys when every failure is confined to one message", () => {
    expect(
      rerequestableKeys([
        "structure json-placeholder: page-courses-widget-exit-fast-settled: en={amount} tr={}",
        "structure json-placeholder: page-courses-widget-custody-hint: {count} appears 1x in en, 2x in tr",
        "structure placeholder-residue: page-courses-x",
      ])
    ).toEqual([
      "page-courses-widget-exit-fast-settled",
      "page-courses-widget-custody-hint",
      "page-courses-x",
    ])
  })

  test("is null when any failure is file-level", () => {
    expect(
      rerequestableKeys([
        "structure json-placeholder: a: en={x} tr={}",
        "structure json-missing-paths: 1 (b)",
      ])
    ).toBeNull()
    expect(
      rerequestableKeys(["structure json-parse: Unexpected token"])
    ).toBeNull()
    expect(rerequestableKeys([])).toBeNull()
  })
})

test.describe("re-requested JSON keys", () => {
  const en = JSON.stringify({ a: "{amount} ETH", b: "Hi", c: "{n} days" })

  test("the subset holds only the English messages asked for", () => {
    expect(JSON.parse(englishSubset(en, ["a", "c", "zz"]) ?? "")).toEqual({
      a: "{amount} ETH",
      c: "{n} days",
    })
    expect(englishSubset(en, ["zz"])).toBeNull()
  })

  test("merging replaces only those keys and keeps key order", () => {
    const out = JSON.stringify({ a: "{} ETH", b: "Hallo", c: "{n} Tage" })
    const merged = mergeKeys(
      out,
      JSON.stringify({ a: "{amount} ETH", b: "x" }),
      ["a"]
    )
    expect(merged).toBe(
      JSON.stringify({ a: "{amount} ETH", b: "Hallo", c: "{n} Tage" }, null, 2)
    )
  })
})

test.describe("gateWithRerequest", () => {
  const english = JSON.stringify({ a: "{amount} ETH", b: "Hi" })
  const bad = JSON.stringify({ a: "{} ETH", b: "Hallo" })
  const good = JSON.stringify({ a: "{amount} ETH" })
  // The real per-key checks, phrased as runGates phrases them
  const gate = async (output: string): Promise<GateResult> => {
    const failures = verifyJson(english, output, "x.json")
      .filter((f) => f.severity === "error")
      .map((f) => `structure ${f.check}: ${f.detail}`)
    return { ok: failures.length === 0, failures }
  }
  const base = {
    destPath: "src/intl/de/x.json",
    fileType: "json" as const,
    english,
    content: bad,
    sanitize: async (t: string) => t,
    gate,
  }

  test("re-requests only the rejected key, re-gates, and counts its tokens", async () => {
    const asked: string[] = []
    const out = await gateWithRerequest({
      ...base,
      translate: async (json) => {
        asked.push(json)
        return { content: good, tokens: { input: 10, output: 5 } }
      },
    })
    expect(asked.map((j) => Object.keys(JSON.parse(j)))).toEqual([["a"]])
    expect(JSON.parse(out.content)).toEqual({ a: "{amount} ETH", b: "Hallo" })
    expect(out.tokens).toEqual({ input: 10, output: 5 })
  })

  test("a reply that still fails throws the new findings", async () => {
    await expect(
      gateWithRerequest({
        ...base,
        translate: async () => ({
          content: bad,
          tokens: { input: 1, output: 1 },
        }),
      })
    ).rejects.toBeInstanceOf(GateError)
  })

  test("a failed re-request reports only the gate's findings", async () => {
    const logged: string[] = []
    const err = await gateWithRerequest({
      ...base,
      translate: async () => {
        throw new Error("Output validation failed after 3 attempts")
      },
      onRerequestError: (m) => logged.push(m),
    }).catch((e) => e)
    expect(err).toBeInstanceOf(GateError)
    expect(err.message).toMatch(/^\[gate\].*structure json-[a-z-]+: a:/)
    expect(err.message).not.toMatch(/validation/)
    expect(logged).toEqual(["Output validation failed after 3 attempts"])
  })

  test("a cost-guard abort is not turned into a gate failure", async () => {
    const fuse = new RunFuseExceededError("[cost-guard] aborting run: $90")
    await expect(
      gateWithRerequest({
        ...base,
        translate: async () => {
          throw fuse
        },
      })
    ).rejects.toBe(fuse)
  })

  test("markdown is never re-requested", async () => {
    let called = false
    await expect(
      gateWithRerequest({
        ...base,
        fileType: "markdown",
        gate: async () => ({
          ok: false,
          failures: ["structure json-placeholder: a: en={x} tr={}"],
        }),
        translate: async () => {
          called = true
          return { content: good, tokens: { input: 0, output: 0 } }
        },
      })
    ).rejects.toBeInstanceOf(GateError)
    expect(called).toBe(false)
  })

  test("without an LLM the gate failure stands", async () => {
    await expect(
      gateWithRerequest({ ...base, translate: null })
    ).rejects.toBeInstanceOf(GateError)
  })
})

test.describe("exclude_path", () => {
  test("built-in exclusions never count as a user exclude matching", () => {
    expect(
      getUserExcludedReason("public/content/cookie-policy/index.md", [
        "developers/tutorialz",
      ])
    ).toBeNull()
  })

  test("a trailing slash on a directory still excludes it", () => {
    expect(
      getExcludedReason("public/content/developers/tutorials/x/index.md", [
        "developers/tutorials/",
      ])
    ).toBe("public/content/developers/tutorials")
  })

  test("excludes a file and everything under a directory", () => {
    const list = ["page-courses.json", "public/content/developers/tutorials"]
    expect(getExcludedReason("src/intl/en/page-courses.json", list)).toBe(
      "src/intl/en/page-courses.json"
    )
    expect(
      getExcludedReason("public/content/developers/tutorials/x/index.md", list)
    ).toBe("public/content/developers/tutorials")
    expect(
      getExcludedReason("src/intl/en/page-courses-2.json", list)
    ).toBeNull()
    expect(
      getExcludedReason("public/content/developers/tutorials-x/index.md", list)
    ).toBeNull()
  })
})

test.describe("GitHub errors are not read as answers", () => {
  const realFetch = globalThis.fetch
  const reply = (fetch: () => Promise<Response>) => {
    globalThis.fetch = fetch
  }
  test.afterEach(() => {
    globalThis.fetch = realFetch
  })

  test("only a 404 means the branch is absent", async () => {
    reply(async () => Response.json({}))
    expect(await branchExists("b")).toBe(true)
    reply(async () => new Response("", { status: 404 }))
    expect(await branchExists("b")).toBe(false)
    reply(async () => new Response("bad token", { status: 401 }))
    await expect(branchExists("b")).rejects.toThrow("401")
  })

  test("a failed PR lookup is not an absent PR", async () => {
    reply(async () => Response.json([]))
    expect(await findOpenPR("b")).toBeNull()
    reply(async () => new Response("bad token", { status: 401 }))
    await expect(findOpenPR("b")).rejects.toThrow("401")
  })

  test("deleting a branch never throws", async () => {
    reply(async () => {
      throw new Error("socket closed")
    })
    expect(await deleteBranch("b")).toBe(false)
  })
})
