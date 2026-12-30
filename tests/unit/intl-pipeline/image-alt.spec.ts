/**
 * Markdown image alt text is translated on both paths, with src and title
 * byte-identical to English. The normalizer used to swap the whole image for a
 * self-closing placeholder and the incremental path sent it raw, so 93% of
 * locale alt text stayed English (PR #19902).
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { structuralRegressions } from "@/scripts/intl-pipeline/lib/gates"
import {
  liftImages,
  liftSectionProse,
  restoreImages,
  restoreSectionProse,
} from "@/scripts/intl-pipeline/lib/llm/code-block-extractor"
import { normalizeContent } from "@/scripts/intl-pipeline/lib/llm/content-normalizer"
import {
  _testOnly,
  restoreNormalizedMarkdown,
} from "@/scripts/intl-pipeline/lib/llm/gemini"
import {
  sectionCodeLoss,
  translateBatchWithParseRetry,
} from "@/scripts/intl-pipeline/lib/llm/incremental-translate"
import { planIncrementalBatches } from "@/scripts/intl-pipeline/lib/llm/plan"
import { rebuildImage } from "@/scripts/intl-pipeline/lib/shared-patterns"
import { verifyMarkdown } from "@/scripts/intl-pipeline/lib/verify-structure"

const { reconstructFromPlaceholders } = _testOnly

const IMAGE_WRAPPER_RE =
  /<HTML-PLACEHOLDER-IMAGE-([0-9a-f]+)>([\s\S]*?)<\/HTML-PLACEHOLDER-IMAGE-\1>/g

/** Normalize, let `translate` rewrite each IMAGE wrapper's alt, reconstruct. */
const fullPath = (markdown: string, translate: (alt: string) => string) => {
  const { normalized, extractions } = normalizeContent(markdown)
  const reply = normalized.replace(
    IMAGE_WRAPPER_RE,
    (_, hash: string, alt: string) =>
      `<HTML-PLACEHOLDER-IMAGE-${hash}>${translate(alt)}</HTML-PLACEHOLDER-IMAGE-${hash}>`
  )
  return restoreNormalizedMarkdown(reply, extractions, normalized, markdown)
}

/** The incremental path's lift + restore, as the planner and main.ts run it. */
const incrementalPath = (
  markdown: string,
  translate: (alt: string) => string
) => {
  const { prose, spans, images } = liftSectionProse(markdown)
  const reply = prose.replace(
    /<HTML-PLACEHOLDER-IMAGE-(\d+)>([\s\S]*?)<\/HTML-PLACEHOLDER-IMAGE-\1>/g,
    (_, i: string, alt: string) =>
      `<HTML-PLACEHOLDER-IMAGE-${i}>${translate(alt)}</HTML-PLACEHOLDER-IMAGE-${i}>`
  )
  return restoreSectionProse(reply, spans, images)
}

const CASES: { name: string; en: string; de: string }[] = [
  {
    name: "plain alt with title",
    en: '![A validator node](./node.png "Node diagram")\n',
    de: '![Übersetzt: A validator node](./node.png "Node diagram")\n',
  },
  {
    name: "image inside a link",
    en: "[![Ethereum logo](./logo.png)](https://ethereum.org/)\n",
    de: "[![Übersetzt: Ethereum logo](./logo.png)](https://ethereum.org/)\n",
  },
  {
    name: "escaped brackets in alt",
    en: "![Merkle \\[root\\] proof](./merkle.png)\n",
    de: "![Übersetzt: Merkle \\[root\\] proof](./merkle.png)\n",
  },
  {
    name: "inline code in alt",
    en: "![Calling `eth_call` from a wallet](./call.png) and `eth_call` again.\n",
    de: "![Übersetzt: Calling `eth_call` from a wallet](./call.png) and `eth_call` again.\n",
  },
  {
    name: "image under a heading with an anchor",
    en: "## Sharding {#sharding}\n\n![Shard chains diagram](./shards.png)\n",
    de: "## Sharding {#sharding}\n\n![Übersetzt: Shard chains diagram](./shards.png)\n",
  },
]

const mark = (alt: string) => `Übersetzt: ${alt}`

test.describe("full path (normalizer)", () => {
  test("alt text reaches the model, src and title do not", () => {
    const { normalized } = normalizeContent(CASES[0].en)
    expect(normalized).toMatch(
      /<HTML-PLACEHOLDER-IMAGE-[0-9a-f]+>A validator node<\/HTML-PLACEHOLDER-IMAGE-[0-9a-f]+>/
    )
    expect(normalized).not.toContain("node.png")
    expect(normalized).not.toContain("Node diagram")
  })

  for (const c of CASES) {
    test(`${c.name}: identity round trip`, () => {
      expect(fullPath(c.en, (alt) => alt)).toBe(c.en)
    })

    test(`${c.name}: translated alt, src untouched`, () => {
      expect(fullPath(c.en, mark)).toBe(c.de)
    })
  }

  test("a corrupted image hash is recovered by position", () => {
    const en = "Text ![A validator node](./node.png) end.\n"
    const { normalized, extractions } = normalizeContent(en)
    const reply = normalized
      .replace(/IMAGE-[0-9a-f]+/g, "IMAGE-000000")
      .replace("A validator node", "Ein Validator-Knoten")
    expect(reconstructFromPlaceholders(reply, extractions, normalized)).toBe(
      "Text ![Ein Validator-Knoten](./node.png) end.\n"
    )
  })

  test("an empty alt stays a self-closing placeholder and round-trips", () => {
    const en = "![](./enterprise-eth.png)\n"
    const { normalized } = normalizeContent(en)
    expect(normalized).toMatch(/^<HTML-PLACEHOLDER-IMAGE-[0-9a-f]+ \/>\n$/)
    expect(fullPath(en, mark)).toBe(en)
  })

  test("an emptied alt falls back to English, inline code included", () => {
    const en = "![Calling `eth_call`](./call.png)\n"
    expect(fullPath(en, () => "")).toBe(en)
  })

  test("a newline or bare brackets in the reply cannot break the image", () => {
    const out = fullPath(
      "![A diagram](./d.png)\n",
      () => "Ein [vereinfachtes]\nDiagramm"
    )
    expect(out).toBe("![Ein \\[vereinfachtes\\] Diagramm](./d.png)\n")
  })

  test("backslashes in the reply cannot end or break the image", () => {
    const en = "![A diagram](./d.png)\n"
    // A dangling backslash would escape the closing bracket.
    expect(fullPath(en, () => "Ein Diagramm \\")).toBe(
      "![Ein Diagramm ](./d.png)\n"
    )
    expect(fullPath(en, () => "Ein Diagramm \\\\")).toBe(
      "![Ein Diagramm \\\\](./d.png)\n"
    )
    // An escaped backslash before a bracket leaves the bracket bare.
    expect(fullPath(en, () => "a \\\\] b")).toBe("![a \\\\\\] b](./d.png)\n")
    // An already-escaped bracket stays as it is.
    expect(fullPath(en, () => "a \\] b")).toBe("![a \\] b](./d.png)\n")
  })

  test("an alt the image regex could not parse back keeps the English", () => {
    const en = "![A diagram](./d.png)"
    expect(rebuildImage(en, "Ein ``a]`` Diagramm")).toBe(en)
    expect(rebuildImage(en, "Ein Diagramm")).toBe("![Ein Diagramm](./d.png)")
  })

  test("a heading anchor is restored next to a translated image", () => {
    const en = "## Shards {#shards}\n\n![Shard diagram](./s.png)\n"
    const { normalized, extractions } = normalizeContent(en)
    const reply = normalized
      .replace("Shards", "Shards DE")
      .replace("Shard diagram", "Shard-Diagramm")
    expect(restoreNormalizedMarkdown(reply, extractions, normalized, en)).toBe(
      "## Shards DE {#shards}\n\n![Shard-Diagramm](./s.png)\n"
    )
  })
})

test.describe("incremental path (planner lift + restore)", () => {
  for (const c of CASES) {
    test(`${c.name}: identity round trip`, () => {
      expect(incrementalPath(c.en, (alt) => alt)).toBe(c.en)
    })

    test(`${c.name}: translated alt, src untouched`, () => {
      expect(incrementalPath(c.en, mark)).toBe(c.de)
    })
  }

  test("an empty alt is lifted self-closing and restored verbatim", () => {
    const en = "Intro ![](./a.png) text.\n"
    const { prose, images } = liftImages(en)
    expect(prose).toBe("Intro <HTML-PLACEHOLDER-IMAGE-0 /> text.\n")
    expect(restoreImages(prose, images)).toBe(en)
  })

  test("images inside a prose fence stay inline", () => {
    const en = "```md\n![Example](./x.png)\n```\n"
    expect(liftImages(en)).toEqual({ prose: en, images: [] })
  })

  const EN_FILE =
    '## Sharding {#sharding}\n\nShard chains split the load.\n\n![Shard chains diagram](./shards.png "Shards")\n'
  const DE_FILE =
    '## Sharding {#sharding}\n\nAlter Text.\n\n![Shard chains diagram](./shards.png "Shards")\n'
  const planned = () =>
    planIncrementalBatches({
      filePath: "sharding.md",
      fileType: "markdown",
      locale: "de",
      languageName: "German",
      englishContent: EN_FILE,
      localeContent: DE_FILE,
      sectionIds: ["sharding"],
      glossaryTerms: new Map(),
    })!

  test("the prompt carries the alt in a wrapper, never the src", () => {
    const plan = planned()
    const section = plan.batches[0].prompt.split("=== SECTIONS ===")[1]
    expect(section).toContain(
      "<HTML-PLACEHOLDER-IMAGE-0>Shard chains diagram</HTML-PLACEHOLDER-IMAGE-0>"
    )
    expect(section).not.toContain("shards.png")
    expect(plan.images.get("sharding")).toEqual([
      '![Shard chains diagram](./shards.png "Shards")',
    ])
  })

  test("a reply that drops or repeats an image tag is a code loss", () => {
    const plan = planned()
    const ok =
      "Shard-Ketten teilen die Last.\n\n<HTML-PLACEHOLDER-IMAGE-0>Diagramm der Shard-Ketten</HTML-PLACEHOLDER-IMAGE-0>"
    expect(plan.codeLoss!("sharding", ok)).toBeNull()
    expect(
      plan.codeLoss!("sharding", "Shard-Ketten teilen die Last.")?.detail
    ).toContain("missing image 0")
    expect(
      sectionCodeLoss(
        "![a](./a.png)",
        "<HTML-PLACEHOLDER-IMAGE-0>x</HTML-PLACEHOLDER-IMAGE-0> <HTML-PLACEHOLDER-IMAGE-0>y</HTML-PLACEHOLDER-IMAGE-0>",
        [],
        ["![a](./a.png)"]
      )?.detail
    ).toContain("repeated image 0")
  })

  test("a lost image outranks lost inline code when picking a reply", async () => {
    const en = "## S {#s}\n\nCall `a` and `b` here.\n\n![A diagram](./d.png)\n"
    const plan = planIncrementalBatches({
      filePath: "s.md",
      fileType: "markdown",
      locale: "de",
      languageName: "German",
      englishContent: en,
      localeContent: "## S {#s}\n\nAlt.\n",
      sectionIds: ["s"],
      glossaryTerms: new Map(),
    })!
    const keepsImage =
      "Rufe a und b hier auf.\n\n<HTML-PLACEHOLDER-IMAGE-0>Ein Diagramm</HTML-PLACEHOLDER-IMAGE-0>"
    const keepsCode =
      "Rufe <HTML-PLACEHOLDER-CODE-0 /> und <HTML-PLACEHOLDER-CODE-1 /> hier auf."
    const replies = [keepsImage, keepsCode, keepsCode]
    const { translations } = await translateBatchWithParseRetry(
      plan.batches[0],
      async () => ({
        text: `<SECTION id="s">\n${replies.shift()}\n</SECTION>`,
        tokensUsed: { input: 0, output: 0 },
      }),
      undefined,
      plan.codeLoss!
    )
    expect(translations.s).toBe(keepsImage)
    expect(
      sectionCodeLoss(en, keepsCode, ["`a`", "`b`"], ["![A diagram](./d.png)"])
    ).toMatchObject({ markers: 1, spans: 0 })
  })

  test("identical images may share one tag", () => {
    const en = "![Logo](./l.png) and ![Logo](./l.png)"
    const { prose, spans, images } = liftSectionProse(en)
    expect(images).toEqual(["![Logo](./l.png)", "![Logo](./l.png)"])
    const reply = prose.replace(/IMAGE-1/g, "IMAGE-0")
    expect(restoreSectionProse(reply, spans, images)).toBe(en)
    expect(sectionCodeLoss(en, reply, spans, images)).toBeNull()
    expect(
      sectionCodeLoss(
        en,
        "<HTML-PLACEHOLDER-IMAGE-0>Logo</HTML-PLACEHOLDER-IMAGE-0> und",
        spans,
        images
      )?.detail
    ).toContain("missing image 1")
  })

  test("a dropped image sharing a src is named by the tag the reply left out", () => {
    const en = "![Old layout](./l.png) then ![New layout](./l.png)"
    const { prose, spans, images } = liftSectionProse(en)
    const reply = prose.replace(
      /<HTML-PLACEHOLDER-IMAGE-1>[\s\S]*?<\/HTML-PLACEHOLDER-IMAGE-1>/,
      ""
    )
    const loss = sectionCodeLoss(en, reply, spans, images)
    expect(loss?.detail).toContain("missing image 1")
    expect(loss?.detail).not.toContain("image 0")
  })

  test("a raw image with an emptied alt is a loss, re-sent before the gate", () => {
    const en = "Text ![Cat](./c.png)."
    const { spans, images } = liftSectionProse(en)
    expect(
      sectionCodeLoss(en, "Text ![](./c.png).", spans, images)
    ).toMatchObject({ markers: 1, detail: "empty alt for image 0" })
    expect(
      sectionCodeLoss(en, "Text ![Katze](./c.png).", spans, images)
    ).toBeNull()
    expect(
      verifyMarkdown(en, "Text ![](./c.png).", "x.md").map((f) => f.check)
    ).toContain("img-alt-empty")
  })

  test("images are judged by src after restore, as the gate does", () => {
    const en = "Text ![Cat](./c.png) and `x`."
    const { prose, spans, images } = liftSectionProse(en)
    const invented = `${prose} ![Hund](./d.png)`
    const loss = sectionCodeLoss(en, invented, spans, images)
    expect(loss).toMatchObject({ markers: 1, spans: 0 })
    expect(loss!.detail).not.toContain("./")
    // So a reply that only drops inline code ranks above it.
    expect(
      sectionCodeLoss(
        en,
        prose.replace(/<HTML-PLACEHOLDER-CODE-0 \/>/, "x"),
        spans,
        images
      )
    ).toMatchObject({ markers: 0, spans: 1 })
    // A raw image with the English src restores to a valid file: no loss.
    const raw = "Text ![Katze](./c.png) und <HTML-PLACEHOLDER-CODE-0 />."
    expect(sectionCodeLoss(en, raw, spans, images)).toBeNull()
    // A raw image with another src is as wrong as an invented one.
    expect(
      sectionCodeLoss(
        en,
        "Text ![Katze](./k.png) und <HTML-PLACEHOLDER-CODE-0 />.",
        spans,
        images
      )
    ).toMatchObject({ markers: 2 })
  })
})

test.describe("verify-structure image gate", () => {
  const en = '![Validator queue](./queue.png "Queue")\n'

  test("a translated alt with the English src passes", () => {
    const errors = verifyMarkdown(
      en,
      '![Validator-Warteschlange](./queue.png "Queue")\n',
      "x.md"
    ).filter((f) => f.severity === "error")
    expect(errors).toEqual([])
  })

  test("each changed src is its own finding, so a baseline mismatch can't hide a new one", () => {
    const en2 = "![A](./a.png)\n\n![B](./b.png)\n"
    const baseline = "![A](./a-old.png)\n\n![B](./b.png)\n"
    const output = "![A](./a-old.png)\n\n![B](./b-new.png)\n"
    expect(
      verifyMarkdown(en2, output, "x.md").filter((f) => f.check === "img-src")
    ).toHaveLength(4)
    expect(
      structuralRegressions({
        destPath: "x.md",
        fileType: "markdown",
        english: en2,
        output,
        baseline,
        baselineEnglish: en2,
        mode: "incremental",
      })
    ).toContain("img-src: ./b.png (en=1 tr=0)")
  })

  test("a changed src or title fails", () => {
    for (const tr of [
      '![Warteschlange](./queue-de.png "Queue")\n',
      '![Warteschlange](./queue.png "Warteschlange")\n',
    ]) {
      expect(verifyMarkdown(en, tr, "x.md").map((f) => f.check)).toContain(
        "img-src"
      )
    }
  })

  test("an alt emptied in translation fails; an empty English alt does not", () => {
    expect(
      verifyMarkdown(en, '![](./queue.png "Queue")\n', "x.md").map(
        (f) => f.check
      )
    ).toContain("img-alt-empty")
    expect(verifyMarkdown("![](./a.png)\n", "![](./a.png)\n", "x.md")).toEqual(
      []
    )
  })

  test("reordered images are paired by src, not position", () => {
    const findings = verifyMarkdown(
      "Compare ![](./a.png) with ![A cat](./cat.png).\n",
      "Vergleiche ![Eine Katze](./cat.png) mit ![](./a.png).\n",
      "x.md"
    )
    expect(findings).toEqual([])
    expect(
      verifyMarkdown(
        "Compare ![](./a.png) with ![A cat](./cat.png).\n",
        "Vergleiche ![](./cat.png) mit ![](./a.png).\n",
        "x.md"
      ).filter((f) => f.check === "img-alt-empty")
    ).toEqual([expect.objectContaining({ detail: "image ./cat.png" })])
  })
})
