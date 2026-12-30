/**
 * Code fence protection on both translation paths.
 *
 * A fence body is source code or reproduced program output: it must reach the
 * locale file byte-identical to English. Only a prose-tagged fence (```text
 * and friends) is translatable. Both paths leaked before this: the normalizer
 * classified an UNTAGGED fence as prose, and the incremental path sent section
 * bodies raw, fences and all.
 */

import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import {
  applyBlockComments,
  collectBlockComments,
  extractCodeBlocks,
  extractCodeFencesOnly,
  liftInlineCode,
  restoreCodeBlocksStrict,
  restoreInlineCode,
} from "../../../src/scripts/intl-pipeline/lib/llm/code-block-extractor"
import { normalizeContent } from "../../../src/scripts/intl-pipeline/lib/llm/content-normalizer"
import { planIncrementalBatches } from "../../../src/scripts/intl-pipeline/lib/llm/plan"
import { classifyFailure } from "../../../src/scripts/intl-pipeline/lib/quarantine"
import {
  FENCED_BLOCK_RE,
  fenceLanguage,
  PROSE_FENCE_TAGS,
} from "../../../src/scripts/intl-pipeline/lib/shared-patterns"
import { verifyMarkdown } from "../../../src/scripts/intl-pipeline/lib/verify-structure"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import {
  _testOnly,
  translateFenceComments,
} from "@/scripts/intl-pipeline/lib/llm/gemini"

/** The real shape of the defect: an untagged `clef` console transcript. */
const UNTAGGED = `$ clef newaccount --keystore <path>
Enter the <password>:`

const PROSE = "1. source vote: the validator made a timely vote"

const EN = `## Heading {#heading}

Prose before.

\`\`\`
${UNTAGGED}
\`\`\`

\`\`\`text
${PROSE}
\`\`\`

\`\`\`solidity
// set the owner
contract Foo { address owner; }
\`\`\`
`

// --- normalizer (full path) -------------------------------------------------

test("normalizer hides an untagged fence body from the model", () => {
  const { normalized } = normalizeContent(EN)
  expect(normalized).not.toContain("clef newaccount")
  expect(normalized).not.toContain("<password>")
})

test("normalizer keeps a text-tagged fence body translatable", () => {
  const { normalized } = normalizeContent(EN)
  expect(normalized).toContain(PROSE)
  // Wrapped, so the model translates the body but not the fence itself.
  expect(normalized).toMatch(
    /<HTML-PLACEHOLDER-CODEBLOCK-[0-9a-f]+>\n1\. source vote/
  )
})

test("normalizer hides a tagged code fence body", () => {
  const { normalized } = normalizeContent(EN)
  expect(normalized).not.toContain("address owner")
})

// --- planner (incremental path) --------------------------------------------

const plan = (
  englishContent: string,
  fileType: "markdown" | "json" = "markdown"
) =>
  planIncrementalBatches({
    filePath: "x.md",
    fileType,
    locale: "de",
    languageName: "German",
    englishContent,
    localeContent: englishContent,
    sectionIds: ["heading"],
    glossaryTerms: new Map(),
  })

test("incremental prompt carries placeholders, not fence bodies", () => {
  const prompt = plan(EN)!.batches[0].prompt
  expect(prompt).not.toContain("clef newaccount")
  expect(prompt).not.toContain("address owner")
  expect(prompt).toContain("<!-- CODE_BLOCK_0 -->")
})

test("incremental prompt still exposes a text-tagged fence", () => {
  const prompt = plan(EN)!.batches[0].prompt
  expect(prompt).toContain(PROSE)
})

test("planner reports the blocks it lifted, per section", () => {
  const { codeBlocks } = plan(EN)!
  expect([...codeBlocks.keys()]).toEqual(["heading"])
  expect(codeBlocks.get("heading")!.map((b) => b.language)).toEqual([
    "",
    "solidity",
  ])
})

test("planner checks a reply against what the section sent, fences lifted", () => {
  const { codeLoss, batches } = plan(EN)!
  const sent = batches[0].prompt
  const body = sent.slice(sent.indexOf("Prose before."))
  const kept = body.slice(0, body.indexOf("</SECTION>")).trim()
  expect(codeLoss!("heading", kept)).toBeNull()
  expect(
    codeLoss!("heading", kept.replace("<!-- CODE_BLOCK_0 -->", ""))
  ).toMatchObject({ markers: 1 })
})

test("planner leaves JSON sections alone", () => {
  const json = JSON.stringify({ heading: "some `inline` value" })
  expect(plan(json, "json")!.codeBlocks.size).toBe(0)
})

test("extraction shrinks what the budget has to pay for", () => {
  const withFences = plan(EN)!
  const withoutFences = plan(EN.replace(/```[\s\S]*?```\n\n/g, ""))!
  expect(withFences.translatableContentBytes).toBeLessThan(
    Buffer.byteLength(EN, "utf-8")
  )
  expect(withFences.translatableContentBytes).toBeGreaterThan(
    withoutFences.translatableContentBytes
  )
})

// --- restore ----------------------------------------------------------------

test("restore rebuilds the fences the model never saw", () => {
  const { prose, blocks } = extractCodeFencesOnly(EN)
  expect(restoreCodeBlocksStrict(prose, blocks, "x.md")).toBe(EN)
})

test("restore refuses a reply that dropped a placeholder", () => {
  const { prose, blocks } = extractCodeFencesOnly(EN)
  const mangled = prose.replace("<!-- CODE_BLOCK_0 -->", "")
  expect(() => restoreCodeBlocksStrict(mangled, blocks, "x.md (de)")).toThrow(
    /dropped 1 code block placeholder\(s\) \(CODE_BLOCK_0x0\) of 2/
  )
})

test("restore refuses a reply that duplicated a placeholder", () => {
  // restoreCodeBlocks fills the first match only, so the second copy would
  // ship as a bare HTML comment with the fence gone.
  const { prose, blocks } = extractCodeFencesOnly(EN)
  const mangled = prose.replace(
    "<!-- CODE_BLOCK_0 -->",
    "<!-- CODE_BLOCK_0 -->\n\n<!-- CODE_BLOCK_0 -->"
  )
  expect(() => restoreCodeBlocksStrict(mangled, blocks, "x.md (de)")).toThrow(
    /CODE_BLOCK_0x2/
  )
})

test("a dropped placeholder quarantines as a parse failure", () => {
  expect(
    classifyFailure(
      'x.md (de) section "heading": dropped 1 code block placeholder(s) (CODE_BLOCK_0) of 2'
    )
  ).toBe("parse")
})

test("extractCodeFencesOnly is extractCodeBlocks minus the prose fences", () => {
  const all = extractCodeBlocks(EN).blocks.map((b) => b.language)
  const code = extractCodeFencesOnly(EN).blocks.map((b) => b.language)
  expect(all).toEqual(["", "text", "solidity"])
  expect(code).toEqual(["", "solidity"])
})

test("block indices stay those of the original scan", () => {
  // CODE_BLOCK_1 is the prose fence, restored inline; the solidity fence keeps
  // index 2 rather than being renumbered.
  const { blocks } = extractCodeFencesOnly(EN)
  expect(blocks.map((b) => b.index)).toEqual([0, 2])
})

// --- comments ---------------------------------------------------------------

const fenceFindings = (en: string, tr: string) =>
  verifyMarkdown(en, tr, "x.md").filter((f) => f.check.startsWith("code-fence"))

test("comments inside lifted fences are still translatable", () => {
  const { blocks } = extractCodeFencesOnly(EN)
  const found = collectBlockComments(blocks)
  expect(found.map((f) => f.comment.text)).toEqual(["set the owner"])
})

test("a translated comment lands back in its fence", () => {
  const { prose, blocks } = extractCodeFencesOnly(EN)
  applyBlockComments(collectBlockComments(blocks), {
    c0: "den Eigentuemer setzen",
  })
  const out = restoreCodeBlocksStrict(prose, blocks, "x.md")
  expect(out).toContain("// den Eigentuemer setzen")
  expect(out).toContain("contract Foo { address owner; }")
})

test("a comment is replaced on its own line, not wherever the text repeats", () => {
  // `owner` appears as code above the comment that mentions it; a whole-block
  // replace would rewrite the code instead.
  const md = ["```js", "const owner = 1", "let x = 2 // owner", "```"].join(
    "\n"
  )
  const { blocks } = extractCodeFencesOnly(md)
  const found = collectBlockComments(blocks)
  applyBlockComments(found, { c0: "Eigentuemer" })
  expect(blocks[0].content).toBe("const owner = 1\nlet x = 2 // Eigentuemer")
})

test("a multi-line comment is rewritten in its own span", () => {
  // The comment's text also sits in the code above it; a whole-block replace
  // would rewrite that copy instead.
  const md = [
    "```js",
    "const s = `the owner\nis here`",
    "/*",
    " the owner",
    "is here",
    "*/",
    "```",
  ].join("\n")
  const { blocks } = extractCodeFencesOnly(md)
  applyBlockComments(collectBlockComments(blocks), { c0: "der Eigentuemer" })
  expect(blocks[0].content).toBe(
    "const s = `the owner\nis here`\n/*\n der Eigentuemer\n*/"
  )
})

test("a dollar pattern in the code survives restore", () => {
  // String replacements read `$&`, `$$`, "$`" and `$'` as patterns.
  const md = ["```bash", 'echo "pid=$$ all=$& tick=$`"', "```"].join("\n")
  const { prose, blocks } = extractCodeFencesOnly(md)
  expect(restoreCodeBlocksStrict(prose, blocks, "x.md")).toBe(md)
})

test("a dollar pattern in a comment translation survives", () => {
  const md = ["```js", "let x = 1 // cost", "```"].join("\n")
  const { blocks } = extractCodeFencesOnly(md)
  applyBlockComments(collectBlockComments(blocks), { c0: "coût en $$" })
  expect(blocks[0].content).toBe("let x = 1 // coût en $$")
})

test("a non-string from the model is skipped, not written in", () => {
  const { blocks } = extractCodeFencesOnly(EN)
  const before = blocks.map((b) => b.content)
  applyBlockComments(collectBlockComments(blocks), {
    c0: 123 as unknown as string,
  })
  expect(blocks.map((b) => b.content)).toEqual(before)
})

test("a null reply keeps the comments and still counts its tokens", async () => {
  const { blocks } = extractCodeFencesOnly(EN)
  const before = blocks.map((b) => b.content)
  const tokensUsed = { input: 10, output: 1 }
  const tokens = await translateFenceComments({
    blocks,
    targetLanguage: "de",
    glossaryTerms: new Map(),
    filePath: "x.md",
    raw: async () => ({ text: "null", tokensUsed }),
  })
  expect(tokens).toEqual(tokensUsed)
  expect(blocks.map((b) => b.content)).toEqual(before)
})

test("comment translation leaves the code untouched", () => {
  const { prose, blocks } = extractCodeFencesOnly(EN)
  applyBlockComments(collectBlockComments(blocks), { c0: "geaendert" })
  const tr = restoreCodeBlocksStrict(prose, blocks, "x.md")
  expect(fenceFindings(EN, tr)).toEqual([])
})

test("planner budgets the separate comment call", () => {
  const withComments = plan(EN)!
  expect(withComments.commentPromptBytes).toBeGreaterThan(0)
  expect(withComments.projectedBytes).toBe(
    withComments.batches.reduce((n, b) => n + b.bytes, 0) +
      withComments.commentPromptBytes
  )
})

test("no comments, no comment call to budget", () => {
  const bare = EN.replace("// set the owner\n", "")
  expect(plan(bare)!.commentPromptBytes).toBe(0)
})

// --- gate -------------------------------------------------------------------

test("gate flags a translated untagged fence", () => {
  const tr = EN.replace(
    "Enter the <password>:",
    "Geben Sie das <Passwort> ein:"
  )
  expect(fenceFindings(EN, tr)).toEqual([
    {
      file: "x.md",
      check: "code-fence-content",
      detail: "fence 1 (`untagged`) body differs from English",
      severity: "error",
      key: expect.any(String),
    },
  ])
})

test("gate allows a translated code comment", () => {
  // Comments are the one translatable thing inside a code fence; 8,431 corpus
  // fences carry translated ones and flagging them would bury the real signal.
  const tr = EN.replace("// set the owner", "// den Eigentuemer setzen")
  expect(fenceFindings(EN, tr)).toEqual([])
})

test("gate flags translated code even when a comment is also translated", () => {
  const tr = EN.replace(
    "// set the owner",
    "// den Eigentuemer setzen"
  ).replace("address owner", "address eigentuemer")
  expect(fenceFindings(EN, tr).map((f) => f.detail)).toEqual([
    "fence 3 (`solidity`) body differs from English",
  ])
})

test("gate allows a translated prose fence", () => {
  const tr = EN.replace(PROSE, "1. Quellen-Stimme: der Validator hat gewaehlt")
  expect(fenceFindings(EN, tr)).toEqual([])
})

test("gate ignores trailing whitespace inside a fence", () => {
  const tr = EN.replace(
    "contract Foo { address owner; }",
    "contract Foo { address owner; }   "
  )
  expect(fenceFindings(EN, tr)).toEqual([])
})

test("gate flags a translated language tag", () => {
  const tr = EN.replace("```solidity", "```solidität")
  expect(fenceFindings(EN, tr).map((f) => f.check)).toEqual(["code-fence-lang"])
})

test("gate passes an untouched translation", () => {
  expect(fenceFindings(EN, EN.replace("Prose before.", "Vorher."))).toEqual([])
})

/**
 * A prose-tagged fence is sent to the model inside a JSON string value, so a
 * `\"` in one is both a translation bug and an escaping hazard: the model has
 * to re-emit it as `\\\"` and a slip kills the whole file+locale task. Two
 * reproduced `npm init` transcripts sat in ```text fences and did exactly that
 * to mr and ur in run 39855262412. A lone `\` is not the signal -- escaped
 * markdown punctuation is legitimate prose.
 */
test("no English prose fence carries an escaped quote", () => {
  const root = path.join(process.cwd(), "public/content")
  const offenders: string[] = []

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "translations") continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith(".md")) continue
      const src = fs.readFileSync(full, "utf-8")
      // The pipeline's own pattern, so the guard cannot drift from what it
      // actually translates: tildes and empty fences included.
      for (const m of src.matchAll(FENCED_BLOCK_RE)) {
        const body = m[4]
        if (!body) continue
        if (!PROSE_FENCE_TAGS.has(fenceLanguage(m[3]))) continue
        if (body.includes('\\"')) {
          offenders.push(path.relative(root, full))
        }
      }
    }
  }
  walk(root)

  expect(offenders).toEqual([])
})

// --- flowcharts -------------------------------------------------------------

const FLOW = [
  "<Flowchart>",
  "",
  "- Entry point (0x00)",
  "  - Is the call data shorter than four bytes?",
  "    - **Yes** Non-ABI calls (0x5E)",
  "    - **No** ABI calls (0x0D)",
  "",
  "</Flowchart>",
].join("\n")

const flowFindings = (tr: string) =>
  verifyMarkdown(FLOW, tr, "x.md").filter((f) =>
    f.check.startsWith("flowchart")
  )

test("a translated flowchart with the same shape passes", () => {
  const tr = FLOW.replace("Entry point", "Einstiegspunkt")
    .replace("**Yes** Non-ABI", "**Ja** Nicht-ABI")
    .replace("**No**", "**Nein**")
  expect(flowFindings(tr)).toEqual([])
})

test("a flowchart that moves an edge label or loses its list fails", () => {
  const moved = FLOW.replace("**Yes** Non-ABI calls", "Non-ABI calls **Yes**")
  expect(flowFindings(moved).map((f) => f.check)).toEqual(["flowchart-shape"])
  const flat = FLOW.replace(/^ +/gm, "")
  expect(flowFindings(flat).map((f) => f.check)).toEqual(["flowchart-shape"])
})

// --- inline code ------------------------------------------------------------

test("lost or altered inline code is a warning, not a gate failure", () => {
  const en = "Call `transfer()` with `amount`.\n\n```js\nlet `fenced`\n```\n"
  const tr = "Llama a `transferir()` con.\n\n```js\nlet `fenced`\n```\n"
  const found = verifyMarkdown(en, tr, "x.md").filter(
    (f) => f.check === "inline-code"
  )
  expect(found).toEqual([
    expect.objectContaining({
      severity: "warn",
      detail:
        "missing `transfer()`, missing `amount`, unexpected `transferir()`",
    }),
  ])
})

test("an inline-code warning counts the spans it doesn't list", () => {
  const spans = Array.from({ length: 7 }, (_, i) => `\`v${i}\``)
  const [found] = verifyMarkdown(`${spans.join(" ")}\n`, "nichts\n", "x.md")
  expect(found.detail).toBe(
    "missing `v0`, missing `v1`, missing `v2`, missing `v3`, missing `v4`, (+2 more missing)"
  )
})

// --- inline code placeholders (incremental path) ----------------------------

test("inline code is lifted outside fences and restored exactly", () => {
  const md =
    "Pay the `base fee` plus `tip`.\n\n```js\nconst `x` = 1\n```\n\nAgain `base fee`.\n"
  const { prose, spans } = liftInlineCode(md)
  expect(spans).toEqual(["`base fee`", "`tip`", "`base fee`"])
  expect(prose).not.toContain("`base fee`")
  expect(prose).toContain("const `x` = 1")
  expect(restoreInlineCode(prose, spans)).toBe(md)
})

test("a reply keeps code English however the prose is translated", () => {
  const { prose, spans } = liftInlineCode("Pay the `base fee`.")
  const reply = prose.replace("Pay the", "Zahle die")
  expect(restoreInlineCode(reply, spans)).toBe("Zahle die `base fee`.")
  // a slightly mangled tag still restores
  expect(restoreInlineCode(reply.replace(" />", "/>"), spans)).toBe(
    "Zahle die `base fee`."
  )
})

test("planner sends placeholders but checks against the spans", () => {
  const p = plan("## Heading {#heading}\n\nPay the `base fee`.\n")!
  expect(p.batches[0].prompt).toContain("<HTML-PLACEHOLDER-CODE-0 />")
  expect(p.batches[0].prompt).not.toContain("`base fee`")
  expect(p.inlineCode.get("heading")).toEqual(["`base fee`"])
  expect(
    p.codeLoss!("heading", "Zahle die <HTML-PLACEHOLDER-CODE-0 />.")
  ).toBeNull()
  expect(p.codeLoss!("heading", "Zahle die Grundgebuehr.")).toEqual({
    markers: 0,
    spans: 1,
    detail: "missing <HTML-PLACEHOLDER-CODE-0 /> (`base fee`)",
  })
  expect(
    plan(JSON.stringify({ heading: "some `inline` value" }), "json")!.codeLoss
  ).toBeNull()
})

// --- code comments -----------------------------------------------------------

test("a full translation puts comments only in their own fences", async () => {
  const english = `## Libraries {#libraries}

For more, see [the docs](https://docs.ethers.org/v6).

\`\`\`js
import x from "https://ethers.org" // or
// or
\`\`\`

  ~~~js copy
  const y = 1 // or
  ~~~
`
  const usage = { input: 10, output: 5 }
  const { translatedContent, tokensUsed } =
    await _testOnly.translateNormalizedMarkdown(
      {
        filePath: "x.md",
        fileContent: english,
        fileType: "markdown",
        targetLanguage: "tr",
        glossaryTerms: new Map(),
      },
      async (prompt, metadata) => {
        if (metadata?.label === "code-comments")
          return {
            text: '{"c0": "veya", "c1": "veya", "c2": "veya"}',
            tokensUsed: { input: 3, output: 2 },
          }
        const page = normalizeContent(english).normalized
        expect(prompt).toContain(page.trim())
        return { text: page, tokensUsed: usage }
      }
    )
  expect(translatedContent.trimEnd()).toBe(
    english.replaceAll("// or", "// veya").trimEnd()
  )
  expect(tokensUsed).toEqual({ input: 13, output: 7 })
})

const applyAll = (language: string, content: string, translated: string[]) => {
  const block = { index: 0, language, content, indent: "" }
  applyBlockComments(
    collectBlockComments([block]),
    Object.fromEntries(translated.map((t, i) => [`c${i}`, t]))
  )
  return block.content
}

test("a comment is written after its marker, not over the same letters in code", () => {
  expect(applyAll("js", "for (x of xs) y() // or", ["veya"])).toBe(
    "for (x of xs) y() // veya"
  )
  expect(applyAll("py", "color = 1  # or", ["veya"])).toBe("color = 1  # veya")
  expect(
    applyAll("js", "f(or /* or */, order /* order */)", ["veya", "sıra"])
  ).toBe("f(or /* veya */, order /* sıra */)")
})

test("a comment that changes length does not displace the ones after it", () => {
  expect(
    applyAll("js", "/*\n * one\n * two\n */\na() // or\nb() // and", [
      "* uno dos",
      "o",
      "y",
    ])
  ).toBe("/*\n * uno dos\n */\na() // o\nb() // y")
})

// --- gate --------------------------------------------------------------------

test("a fence the parser no longer pairs fails the gate", () => {
  const english = "```js\na()\n```\n\n```js\nb()\n```\n"
  const translated = "```js\nx()\n```\n\n```js\ny()\n ```\n"
  expect(verifyMarkdown(english, translated, "x.md")).toMatchObject([
    { check: "code-fence-count", severity: "error" },
  ])
  expect(verifyMarkdown("~~~js\na()\n~~~\n", "a()\n", "x.md")).toMatchObject([
    { check: "code-fence-count" },
  ])
})
