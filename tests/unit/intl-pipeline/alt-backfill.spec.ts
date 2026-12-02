/**
 * `mode: alt_backfill` translates the image alts an existing translation left
 * in English, for pairs whose English has not moved, without touching anything
 * else in the file or writing a manifest (FUTURE.md 1c).
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { runSanitizer } from "@/scripts/intl-pipeline/intl-sanitizer"
import { mdxCompileError } from "@/scripts/intl-pipeline/lib/gates"
import {
  applyAltReplies,
  backfillAlts,
  findAltCandidates,
  parseAltReply,
  planAltBackfill,
} from "@/scripts/intl-pipeline/lib/llm/alt-backfill"
import { normalizeContent } from "@/scripts/intl-pipeline/lib/llm/content-normalizer"
import { restoreNormalizedMarkdown } from "@/scripts/intl-pipeline/lib/llm/gemini"
import { failureClass } from "@/scripts/intl-pipeline/lib/quarantine"
import { rebuildImage } from "@/scripts/intl-pipeline/lib/shared-patterns"
import { generateRunSummary } from "@/scripts/intl-pipeline/lib/workflows/pr-creation"
import { shouldAbortRun } from "@/scripts/intl-pipeline/lib/workflows/utils"

const EN = `---
title: Gas
lang: en
---

# Gas {#gas}

Gas is the fee for computation.

![Diagram showing how gas is spent](./gas.png)

## Fees {#fees}

![Base fee and tip](./fee.png "Fee chart") and ![MetaMask](./mm.png) side by side.

![Two charts](./a.png) ![Two charts](./b.png)

\`\`\`md
![Code sample image](./code.png)
\`\`\`

Inline \`![Not an image](./x.png)\` stays code.
`

const DE = `---
title: Gas
lang: de
---

# Gas {#gas}

Gas ist die Gebühr für Berechnungen.

![Diagram showing how gas is spent](./gas.png)

## Gebühren {#fees}

![Grundgebühr und Trinkgeld](./fee.png "Fee chart") und ![MetaMask](./mm.png) nebeneinander.

![Two charts](./b.png) ![Two charts](./a.png)

\`\`\`md
![Code sample image](./code.png)
\`\`\`

Inline \`![Not an image](./x.png)\` bleibt Code.
`

const GLOSSARY = async () => new Map([["gas", "Gas"]])

const run = (
  locale: string,
  reply: (prompt: string) => string,
  prompts: string[] = [],
  english = EN
) =>
  backfillAlts({
    destPath: "public/content/translations/de/gas/index.md",
    english,
    locale,
    targetLanguage: "de",
    glossary: GLOSSARY,
    call: async (prompt) => {
      prompts.push(prompt)
      return { text: reply(prompt), tokensUsed: { input: 100, output: 20 } }
    },
  })

const ALL_DE = JSON.stringify({
  a0: "Diagramm, wie Gas verbraucht wird",
  a1: "Zwei Diagramme",
  a2: "Zwei Diagramme",
})

test.describe("findAltCandidates", () => {
  test("pairs by src and keeps only alts identical to English", () => {
    const alts = findAltCandidates(EN, DE).map((c) => c.alt)
    // fee.png is translated; mm.png is a bare name; fences and code spans are code
    expect(alts).toEqual([
      "Diagram showing how gas is spent",
      "Two charts",
      "Two charts",
    ])
  })

  test("pairs reordered images by src, not position", () => {
    const swapped = DE.replace(
      "![Two charts](./b.png) ![Two charts](./a.png)",
      "![Zwei Diagramme](./b.png) ![Two charts](./a.png)"
    )
    const found = findAltCandidates(EN, swapped)
    expect(found.map((c) => c.image)).toContain("![Two charts](./a.png)")
    expect(found.map((c) => c.image)).not.toContain(
      "![Zwei Diagramme](./b.png)"
    )
  })

  test("skips empty, single-word and acronym alts", () => {
    const en = "![](./a.png)\n\n![EVM](./b.png)\n\n![Uniswap](./c.png)\n"
    expect(findAltCandidates(en, en)).toEqual([])
  })

  test("skips an image whose src the locale changed", () => {
    const de = DE.replace("./gas.png", "./gas-de.png")
    expect(findAltCandidates(EN, de).map((c) => c.alt)).not.toContain(
      "Diagram showing how gas is spent"
    )
  })

  test("context is the translated paragraph, or the one before a lone image", () => {
    const [lone] = findAltCandidates(EN, DE)
    expect(lone.context).toBe("Gas ist die Gebühr für Berechnungen.")
    const inline = findAltCandidates(
      "Text ![Alt text here](./i.png) more.\n",
      "Texte ![Alt text here](./i.png) plus.\n"
    )[0]
    expect(inline.context).toBe("Texte plus.")
  })

  test("context drops list and quote markers", () => {
    const en = "- one\n- two\n\n![Alt text here](./i.png)\n"
    const de = "- eins\n1. zwei\n> > drei\n\n![Alt text here](./i.png)\n"
    expect(findAltCandidates(en, de)[0].context).toBe("eins zwei drei")
  })

  test("skips images inside HTML comments", () => {
    const md = "<!-- ![Commented out image](./c.png) -->\n"
    expect(findAltCandidates(md, md)).toEqual([])
  })

  test("lifts inline code out of the alt", () => {
    const md = "![The `transfer` call flow](./t.png)\n"
    const [c] = findAltCandidates(md, md)
    expect(c.prose).toBe("The <HTML-PLACEHOLDER-CODE-0 /> call flow")
    expect(c.spans).toEqual(["`transfer`"])
  })

  test("finds images in CRLF files, frontmatter and fences masked", () => {
    const crlf = (s: string) => s.replace(/\n/g, "\r\n")
    const found = findAltCandidates(crlf(EN), crlf(DE))
    expect(found.map((c) => c.alt)).toEqual([
      "Diagram showing how gas is spent",
      "Two charts",
      "Two charts",
    ])
    expect(found[0].context).toBe("Gas ist die Gebühr für Berechnungen.")
    for (const c of found)
      expect(crlf(DE).slice(c.start, c.start + c.image.length)).toBe(c.image)
  })
})

test.describe("applyAltReplies", () => {
  test("rewrites only the alts, src and title byte-for-byte", () => {
    const md = '![Base fee and tip](./fee.png "Fee chart")\n'
    const loc = `Vorher.\n\n${md}`
    const c = findAltCandidates(md, loc)
    const { content, applied } = applyAltReplies(loc, c, {
      a0: "Grundgebühr [und] Trinkgeld",
    })
    expect(applied).toEqual([0])
    expect(content).toBe(
      'Vorher.\n\n![Grundgebühr \\[und\\] Trinkgeld](./fee.png "Fee chart")\n'
    )
  })

  test("round-trips inline code; drops a reply that lost it", () => {
    const md = "![The `transfer` call flow](./t.png)\n"
    const c = findAltCandidates(md, md)
    expect(
      applyAltReplies(md, c, {
        a0: "Der Ablauf des <HTML-PLACEHOLDER-CODE-0 />-Aufrufs",
      }).content
    ).toBe("![Der Ablauf des `transfer`-Aufrufs](./t.png)\n")
    expect(applyAltReplies(md, c, { a0: "Der Ablauf" }).applied).toEqual([])
    expect(
      applyAltReplies(md, c, { a0: "<HTML-PLACEHOLDER-CODE-7 /> Ablauf" })
        .applied
    ).toEqual([])
  })

  test("ignores empty, unchanged and missing replies", () => {
    const c = findAltCandidates(EN, DE)
    const out = applyAltReplies(DE, c, { a0: "", a1: "Two charts" })
    expect(out).toEqual({ content: DE, applied: [], kept: 1, broken: 0 })
  })

  test("keeps CRLF line endings", () => {
    const crlf = (s: string) => s.replace(/\n/g, "\r\n")
    const de = crlf(DE)
    const { content, applied } = applyAltReplies(
      de,
      findAltCandidates(crlf(EN), de),
      JSON.parse(ALL_DE)
    )
    expect(applied).toEqual([0, 1, 2])
    expect(content.replace(/\r\n/g, "")).not.toContain("\n")
    expect(content).toContain("![Zwei Diagramme](./a.png)\r\n")
  })
})

test.describe("parseAltReply", () => {
  test("accepts a fenced JSON object and drops non-strings", () => {
    expect(parseAltReply('```json\n{"a0": "x", "a1": 3}\n```')).toEqual({
      a0: "x",
    })
  })

  test("rejects prose and arrays", () => {
    expect(parseAltReply("Here you go")).toBeNull()
    expect(parseAltReply('["x"]')).toBeNull()
  })
})

test.describe("rebuildImage MDX safety", () => {
  test("escapes braces and a stray < so a translated alt still compiles", async () => {
    const rebuilt = rebuildImage("![Fees](./f.png)", "Gebühren {offen} a < b {")
    expect(rebuilt).toBe("![Gebühren \\{offen\\} a \\< b \\{](./f.png)")
    expect(await mdxCompileError(`${rebuilt}\n`)).toBeNull()
    expect(await mdxCompileError("![Gebühren a {](./f.png)\n")).not.toBeNull()
  })

  test("an RTL span survives rebuild, sanitizer and MDX compile on the full path", async () => {
    const image = "![Illustration of the ERC-20 interface](./i.png)"
    const en = `---\ntitle: T\nlang: en\n---\n\n# T {#t}\n\nText.\n\n${image}\n`
    const alt = 'توضيح لواجهة <span dir="ltr">ERC-20</span>'
    const rebuilt = `![${alt}](./i.png)`
    const { normalized, extractions } = normalizeContent(en)
    const reply = normalized
      .replace("lang: en", "lang: ar")
      .replace(
        /(<HTML-PLACEHOLDER-IMAGE-[0-9a-f]+>)[^<]*(<\/HTML-PLACEHOLDER-IMAGE-[0-9a-f]+>)/,
        (_, open: string, close: string) => open + alt + close
      )
    const ar = restoreNormalizedMarkdown(reply, extractions, normalized, en)
    expect(ar).toContain(rebuilt)
    const sanitized = await runSanitizer(
      [{ path: "public/content/translations/ar/x/index.md", content: ar }],
      undefined,
      new Map([["public/content/x/index.md", en]])
    )
    const out =
      sanitized.changedFiles?.find((f) => f.path.endsWith("index.md"))
        ?.content ?? ar
    expect(out).toContain(rebuilt)
    expect(await mdxCompileError(out)).toBeNull()
  })

  test("escapes a < that is not a balanced, self-closing or placeholder tag", async () => {
    const cases: Array<[string, string]> = [
      ["a<b vergleich", "a\\<b vergleich"],
      ["Zeile<br>zwei", "Zeile\\<br>zwei"],
      ["<b>offen ohne ende", "\\<b>offen ohne ende"],
      ["Kontakt <email@x.org>", "Kontakt \\<email@x.org>"],
      ["Link <https://x.org>", "Link \\<https://x.org>"],
      ["Zeile<br/>zwei", "Zeile<br/>zwei"],
      ['<Emoji text=":x:" size={1} /> ok', '<Emoji text=":x:" size={1} /> ok'],
      ["<b>fett</b> {x}", "<b>fett</b> \\{x\\}"],
      ["<span>`a<b`</span>", "<span>`a<b`</span>"],
    ]
    for (const [alt, want] of cases) {
      const rebuilt = rebuildImage("![a b](./f.png)", alt)
      expect(rebuilt).toBe(`![${want}](./f.png)`)
      expect(await mdxCompileError(`${rebuilt}\n`)).toBeNull()
    }
  })

  test("leaves code spans, escaped characters and placeholder tags alone", () => {
    expect(
      rebuildImage(
        "![a b](./f.png)",
        "x `{y}` \\{z <HTML-PLACEHOLDER-CODE-0 />"
      )
    ).toBe("![x `{y}` \\{z <HTML-PLACEHOLDER-CODE-0 />](./f.png)")
  })
})

test.describe("planAltBackfill", () => {
  test("builds the candidates and the exact prompt backfillAlts sends", async () => {
    const plan = await planAltBackfill({
      english: EN,
      locale: DE,
      targetLanguage: "de",
      glossary: GLOSSARY,
    })
    const prompts: string[] = []
    await run(DE, () => ALL_DE, prompts)
    expect(prompts).toEqual([plan!.prompt])
    expect(plan!.candidates).toHaveLength(3)
    expect(plan!.prompt).toContain("to German (de)")
    expect(plan!.prompt).toContain('"gas" -> "Gas"')
    expect(plan!.prompt).toContain('"alt": "Diagram showing how gas is spent"')
    expect(plan!.prompt).toContain('"context": "Gas ist die Gebühr')
    expect(plan!.prompt).not.toContain("./gas.png")
  })

  test("is null, with no glossary fetch, when nothing is left in English", async () => {
    let fetched = false
    const plan = await planAltBackfill({
      english: EN,
      locale: EN.replace(/!\[[^\]]*\]/g, "![]"),
      targetLanguage: "de",
      glossary: async () => {
        fetched = true
        return new Map()
      },
    })
    expect(plan).toBeNull()
    expect(fetched).toBe(false)
  })
})

test.describe("backfillAlts", () => {
  test("translates the English alts and leaves the rest of the file alone", async () => {
    const result = await run(DE, () => ALL_DE)
    expect(result.detail).toBe("3/3 alts")
    expect(result.content).toBe(
      DE.replace(
        "![Diagram showing how gas is spent]",
        "![Diagramm, wie Gas verbraucht wird]"
      ).replace(
        "![Two charts](./b.png) ![Two charts](./a.png)",
        "![Zwei Diagramme](./b.png) ![Zwei Diagramme](./a.png)"
      )
    )
  })

  test("an alt with braces no longer sinks the file", async () => {
    const result = await run(DE, () =>
      JSON.stringify({ a0: "Gebühren {Diagramm}", a1: "Zwei", a2: "Zwei" })
    )
    expect(result.content).toContain("![Gebühren \\{Diagramm\\}](./gas.png)")
  })

  test("makes no call when nothing is left in English", async () => {
    const prompts: string[] = []
    const result = await run(
      EN.replace(/!\[[^\]]*\]/g, "![]"),
      () => "",
      prompts
    )
    expect(prompts).toEqual([])
    expect(result.content).toBeNull()
  })

  test("an unparsable reply fails the pair", async () => {
    await expect(run(DE, () => "Sorry, I can't")).rejects.toThrow(
      /\[alt-backfill\] .*unparsable reply; file left unchanged/
    )
  })

  test("alts the model keeps in English are a skip, not a failure", async () => {
    const result = await run(DE, () =>
      JSON.stringify({
        a0: "Diagram showing how gas is spent",
        a1: "Two charts",
        a2: "Two charts",
      })
    )
    expect(result.content).toBeNull()
    expect(result.detail).toBe("no alt changed (3/3 kept in English)")
  })

  test("a reply that applies nothing and misses, empties or misnames alts fails the pair", async () => {
    for (const reply of [{}, { zz: "x" }, { a0: "", a1: "", a2: "" }])
      await expect(run(DE, () => JSON.stringify(reply))).rejects.toThrow(
        /no alt applied: 3\/3 missing or empty/
      )
  })

  test("a partial reply ships what applied and names what is missing", async () => {
    const result = await run(DE, () =>
      JSON.stringify({ a0: "Diagramm", a1: "", a2: "Zwei" })
    )
    expect(result.detail).toBe("2/3 alts (1 missing)")
    expect(result.content).toContain("![Diagramm](./gas.png)")
    expect(result.content).toContain("![Two charts](./b.png)")
  })

  test("a prompt over the per-call ceiling is refused before the call", async () => {
    const many = Array.from(
      { length: 200 },
      (_, i) =>
        `${"Context words ".repeat(30)}\n\n![A fairly long alt text number ${i} here](./i${i}.png)`
    ).join("\n\n")
    const prompts: string[] = []
    await expect(run(many, () => "{}", prompts, many)).rejects.toThrow(
      /over the 65536-byte ceiling/
    )
    expect(prompts).toEqual([])
  })

  test("a reply whose only changes break inline code fails the pair", async () => {
    await expect(
      run(DE, () =>
        JSON.stringify({
          a0: "Diagram showing how gas is spent",
          a1: "Zwei <HTML-PLACEHOLDER-CODE-3 />",
          a2: "Two charts",
        })
      )
    ).rejects.toThrow(
      /no alt applied: 0\/3 missing or empty, 1\/3 broke inline code/
    )
  })

  test("an alt the gate rejects is dropped and the rest ship", async () => {
    const result = await run(DE, () =>
      JSON.stringify({
        a0: 'siehe href="/wallets"',
        a1: "Zwei",
        a2: "Zwei",
      })
    )
    expect(result.detail).toBe("2/3 alts (1 dropped by the gate)")
    expect(result.content).toContain("![Diagram showing how gas is spent]")
    expect(result.content).toContain("![Zwei](./a.png)")
  })

  test("a reply whose only change the gate rejects fails the pair", async () => {
    await expect(
      run(DE, () =>
        JSON.stringify({
          a0: 'siehe href="/wallets"',
          a1: "Two charts",
          a2: "Two charts",
        })
      )
    ).rejects.toThrow(/gate: structure internal-href/)
  })
})

test.describe("failed backfills reach the run report", () => {
  test("an alt_backfill failure gets no quarantine class and the PR body reruns it in alt_backfill mode", async () => {
    const err = await run(DE, () => "not json").catch((e: Error) => e)
    expect(err).toBeInstanceOf(Error)
    const message = (err as Error).message
    // main.ts records failureClass(message, mode); null means quarantined: false
    expect(failureClass(message, "alt_backfill")).toBeNull()
    expect(
      failureClass("[gemini] finishReason=RECITATION", "alt_backfill")
    ).toBeNull()
    expect(failureClass("[gemini] finishReason=RECITATION", "auto")).toBe(
      "refusal"
    )
    expect(
      shouldAbortRun({
        unhandledFailures: 1,
        translatedFiles: 0,
        stampedManifests: false,
      })
    ).toBe(true)
    const body = generateRunSummary(
      ["de"],
      [{ path: "x.md", content: "" }],
      "alt_backfill",
      undefined,
      [{ locale: "de", file: "public/content/gas/index.md", message: "m" }]
    )
    expect(body).toContain(
      'target_path="public/content/gas/index.md" -f target_languages="de" -f mode=alt_backfill'
    )
  })
})
