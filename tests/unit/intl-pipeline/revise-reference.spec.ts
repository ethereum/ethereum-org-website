/**
 * Queue 65: a unit English modified went out as English only, so the model
 * retranslated it and reworded every unchanged sentence (PRs #20251, #20254).
 * A modified unit now carries its old English and existing translation, and
 * the model revises.
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { MAX_BATCHES_PER_FILE } from "@/scripts/intl-pipeline/constants"
import {
  extractCodeFencesOnly,
  liftReference,
  liftReferenceLinks,
  liftSectionProse,
  REFERENCE_ONLY_TAG,
  TRANSLATE_ANEW_TAG,
} from "@/scripts/intl-pipeline/lib/llm/code-block-extractor"
import { sectionCodeLoss } from "@/scripts/intl-pipeline/lib/llm/incremental-translate"
import { planIncrementalBatches } from "@/scripts/intl-pipeline/lib/llm/plan"
import { liftUnchangedBlocks } from "@/scripts/intl-pipeline/pipeline"

const plan = (opts: {
  fileType: "markdown" | "json"
  englishA?: string
  englishB: string
  locale: string
  sectionIds: string[]
}) =>
  planIncrementalBatches({
    filePath: opts.fileType === "json" ? "x.json" : "x.md",
    fileType: opts.fileType,
    locale: "de",
    languageName: "German",
    englishContent: opts.englishB,
    localeContent: opts.locale,
    sectionIds: opts.sectionIds,
    glossaryTerms: new Map(),
    englishAContent: opts.englishA,
  })

/** The <REFERENCE> block a prompt carries for `id`, or null. */
const referenceOf = (prompt: string, id: string) =>
  prompt.match(
    new RegExp(`<REFERENCE id="${id}">\\n([\\s\\S]*?)\\n</REFERENCE>`)
  )?.[1] ?? null

const json = (o: Record<string, string>) => JSON.stringify(o, null, 2) + "\n"

test.describe("JSON", () => {
  const englishA = json({
    a: "Ethereum is a network. It runs apps.",
    b: "Unchanged.",
  })
  const englishB = json({
    a: "Ethereum is a network. It runs many apps.",
    b: "Unchanged.",
    c: "A new key.",
  })
  const locale = json({
    a: "Ethereum ist ein Netzwerk. Es führt Apps aus.",
    b: "Unverändert.",
  })

  test("a modified key carries its old English and existing translation", () => {
    const prompt = plan({
      fileType: "json",
      englishA,
      englishB,
      locale,
      sectionIds: ["a", "c"],
    })!.batches[0].prompt
    expect(referenceOf(prompt, "a")).toBe(
      [
        "<OLD_ENGLISH>",
        "Ethereum is a network. It runs apps.",
        "</OLD_ENGLISH>",
        "<EXISTING_TRANSLATION>",
        "Ethereum ist ein Netzwerk. Es führt Apps aus.",
        "</EXISTING_TRANSLATION>",
      ].join("\n")
    )
    expect(prompt).toContain("REVISING EXISTING TRANSLATIONS:")
    expect(prompt).toContain('</REFERENCE>\n<SECTION id="a" action="TRANSLATE"')
  })

  test("an added key carries none, and its prompt is today's", () => {
    const added = plan({
      fileType: "json",
      englishA,
      englishB,
      locale,
      sectionIds: ["c"],
    })!
    expect(referenceOf(added.batches[0].prompt, "c")).toBeNull()
    expect(added.batches[0].prompt).not.toContain("REVISING")
    const withoutBaseline = plan({
      fileType: "json",
      englishB,
      locale,
      sectionIds: ["c"],
    })!
    expect(added.batches[0].prompt).toBe(withoutBaseline.batches[0].prompt)
  })

  test("a key whose English did not change, or whose locale is English, carries none", () => {
    const prompt = plan({
      fileType: "json",
      englishA: json({ a: "Same.", b: "Old." }),
      englishB: json({ a: "Same.", b: "New." }),
      locale: json({ a: "Gleich.", b: "Old." }),
      sectionIds: ["a", "b"],
    })!.batches[0].prompt
    expect(referenceOf(prompt, "a")).toBeNull()
    expect(referenceOf(prompt, "b")).toBeNull()
  })

  test("a reference that would pass the content budget is dropped, and counted when kept", () => {
    const long = (word: string) => `${word} `.repeat(3_000).trim()
    const big = plan({
      fileType: "json",
      englishA: json({ big: long("old"), small: "Old." }),
      englishB: json({ big: long("new"), small: "New." }),
      locale: json({ big: long("alt"), small: "Alt." }),
      sectionIds: ["big", "small"],
    })!
    const prompts = big.batches.map((b) => b.prompt).join("\n")
    expect(referenceOf(prompts, "big")).toBeNull()
    expect(referenceOf(prompts, "small")).not.toBeNull()
    expect(big.batches.some((b) => b.overCeiling)).toBe(false)

    const without = plan({
      fileType: "json",
      englishB: json({ big: long("new"), small: "New." }),
      locale: json({ big: long("alt"), small: "Alt." }),
      sectionIds: ["big", "small"],
    })!
    expect(big.projectedBytes).toBeGreaterThan(without.projectedBytes)
    // The budget grows by exactly the bytes references add, never by chunks
    expect(big.translatableBytes).toBe(without.translatableBytes)
    expect(big.referenceSizes.size).toBe(1)
    expect(big.budget.chunks).toBe(without.budget.chunks)
    expect(big.budget.limitBytes).toBe(
      without.budget.limitBytes + big.projectedBytes - without.projectedBytes
    )
  })

  test("a locale value still in English, or one with a link English changed, offers neither", () => {
    const prompt = plan({
      fileType: "json",
      englishA: json({
        a: "Old wording here.",
        b: 'Read <a href="https://old.example.org/">the guide</a> first.',
      }),
      englishB: json({
        a: "New wording here.",
        b: 'Read <a href="https://new.example.org/">the guide</a> first, please.',
      }),
      locale: json({
        a: "Old wording here. ",
        b: 'Lies zuerst <a href="https://old.example.org/">den Leitfaden</a>.',
      }),
      sectionIds: ["a", "b"],
    })!.batches[0].prompt
    expect(referenceOf(prompt, "a")).toBeNull()
    const b = referenceOf(prompt, "b")!
    expect(b).not.toContain("old.example.org")
    expect(b).toContain(`href="${REFERENCE_ONLY_TAG}"`)
  })

  test("a value or frontmatter field whose locale lost a number offers none", () => {
    const prompt = plan({
      fileType: "json",
      englishA: json({ a: "A transfer costs 21000 gas. It is fast." }),
      englishB: json({ a: "A transfer costs 21000 gas. It is very fast." }),
      locale: json({
        a: "Eine Überweisung kostet wenig Gas. Sie ist schnell.",
      }),
      sectionIds: ["a"],
    })!.batches[0].prompt
    expect(prompt).not.toContain("<REFERENCE")

    const doc = (description: string) =>
      `---\ntitle: T\ndescription: ${description}\nlang: en\n---\n\n## Usage {#usage}\n\nBody text here.\n`
    const md = plan({
      fileType: "markdown",
      englishA: doc("Staking needs 32 ETH. Learn how."),
      englishB: doc("Staking needs 32 ETH. Learn how it works."),
      locale: doc("Staking braucht etwas ETH. Erfahre wie.").replace(
        "lang: en",
        "lang: de"
      ),
      sectionIds: ["frontmatter:description"],
    })!.batches[0].prompt
    expect(md).not.toContain("<REFERENCE")
  })

  test("a value copying the new English, or with a renamed ICU argument, offers none", () => {
    const newEn =
      "Run a validator from home and earn rewards while you help keep Ethereum secure for everyone."
    const copied = plan({
      fileType: "json",
      englishA: json({ k: "Stake ETH to help secure the network." }),
      englishB: json({ k: newEn }),
      locale: json({ k: newEn.replace("everyone", "all users") }),
      sectionIds: ["k"],
    })!.batches[0].prompt
    expect(copied).not.toContain("<REFERENCE")

    const renamed = plan({
      fileType: "json",
      englishA: json({ k: "You have {count} new messages from your friends." }),
      englishB: json({
        k: "You have {total} new messages from your friends today.",
      }),
      locale: json({
        k: "Du hast {count} neue Nachrichten von deinen Freunden.",
      }),
      sectionIds: ["k"],
    })!.batches[0].prompt
    expect(renamed).not.toContain("<REFERENCE")
  })

  test("a frontmatter list item left in English is marked, the others offered", () => {
    const doc = (title: string, items: string[]) =>
      `---\ntitle: ${title}\nsummaryPoints:\n${items.map((i) => `  - ${i}`).join("\n")}\n---\n\n## Intro {#intro}\n\nBody.\n`
    const en = [
      "Ethereum lets you send money anywhere.",
      "Validators secure the network with stake.",
      "Apps run on a shared computer.",
    ]
    const de = [
      "Ethereum ermöglicht es dir, Geld überallhin zu senden.",
      en[1],
      "Apps laufen auf einem gemeinsamen Computer.",
    ]
    const prompt = plan({
      fileType: "markdown",
      englishA: doc("Title", en),
      englishB: doc("Title", [
        en[0],
        en[1],
        "Apps run on one shared global computer.",
      ]),
      locale: doc("Titel", de),
      sectionIds: ["frontmatter:summaryPoints"],
    })!.batches[0].prompt
    const existing = referenceOf(prompt, "frontmatter:summaryPoints")!.split(
      "<EXISTING_TRANSLATION>"
    )[1]
    expect(existing).toContain([de[0], TRANSLATE_ANEW_TAG, de[2]].join("\n"))
  })

  test("a file references would push over the batch cap goes without them", () => {
    // ~9KB a value: with both references a key fills a batch alone, 40 > 32
    const keys = Array.from({ length: 40 }, (_, i) => `k${i}`)
    const file = (word: string) =>
      json(Object.fromEntries(keys.map((k) => [k, `${word} `.repeat(2_250)])))
    const warn = console.warn
    const logged: string[] = []
    console.warn = (message: string) => logged.push(message)
    try {
      const planned = plan({
        fileType: "json",
        englishA: file("old"),
        englishB: file("new"),
        locale: file("alt"),
        sectionIds: keys,
      })!
      expect(planned.tooManyBatches).toBe(false)
      expect(planned.overBudget).toBe(false)
      expect(planned.referenceSizes.size).toBe(0)
      expect(planned.batches.length).toBeLessThan(MAX_BATCHES_PER_FILE)
    } finally {
      console.warn = warn
    }
    expect(logged).toEqual([
      "  x.json (de): sent without revise references (batch cap)",
    ])
  })

  test("an element English deleted is reference-only", () => {
    const prompt = plan({
      fileType: "json",
      englishA: json({
        a: 'Watch <YouTube id="abc123" start="30" /> and read<sup>1</sup> it.',
      }),
      englishB: json({ a: "Watch the talk and read it now." }),
      locale: json({
        a: 'Schau <YouTube id="abc123" start="30" /> und lies<sup>1</sup> es.',
      }),
      sectionIds: ["a"],
    })!.batches[0].prompt
    const reference = referenceOf(prompt, "a")!
    expect(reference).not.toContain("abc123")
    expect(reference).not.toContain("sup>")
    expect(reference).toContain(`Schau ${REFERENCE_ONLY_TAG} und`)
  })
})

test.describe("markdown", () => {
  const enA =
    "A statement is sound when it holds.\n\nThe cave story.\n\n- complete proofs\n- sound proofs"
  const enB = enA.replace("The cave story.", "The cave story, extended.")
  const loc =
    "Eine Aussage ist korrekt, wenn sie gilt.\n\nDie Höhlengeschichte.\n\n- vollständige Beweise\n- korrekte Beweise"
  const doc = (title: string, body: string) =>
    `---\ntitle: ${title}\nlang: en\n---\n\n## Proofs {#proofs}\n\n${body}\n`

  test("kept units carry the same markers in the reference", () => {
    expect(liftUnchangedBlocks(enB, enA, loc).reference).toEqual({
      english:
        "<!-- KEEP_BLOCK_0 -->\n\nThe cave story.\n\n<!-- KEEP_BLOCK_1 -->",
      existing:
        "<!-- KEEP_BLOCK_0 -->\n\nDie Höhlengeschichte.\n\n<!-- KEEP_BLOCK_1 -->",
    })
  })

  test("kept list items carry the same markers in the reference", () => {
    const a =
      "- **Live**: the wallet is live and used by real people today.\n- **Fees**: the wallet supports EIP-1559 transactions.\n- **Team**: an active team maintains the wallet."
    const b = a.replace(
      "supports EIP-1559 transactions.",
      "lets users set fee market fields on Mainnet."
    )
    const l =
      "* **Live**: Die Wallet ist live und wird heute genutzt.\n* **Gebühren**: Die Wallet unterstützt EIP-1559-Transaktionen.\n* **Team**: Ein aktives Team pflegt die Wallet."
    expect(liftUnchangedBlocks(b, a, l).reference).toEqual({
      english:
        "<!-- KEEP_BLOCK_0 -->\n- **Fees**: the wallet supports EIP-1559 transactions.\n<!-- KEEP_BLOCK_1 -->",
      existing:
        "<!-- KEEP_BLOCK_0 -->\n* **Gebühren**: Die Wallet unterstützt EIP-1559-Transaktionen.\n<!-- KEEP_BLOCK_1 -->",
    })
  })

  test("a modified section and frontmatter field render with their references", () => {
    const prompt = plan({
      fileType: "markdown",
      englishA: doc("Proofs", enA),
      englishB: doc("Zero-knowledge proofs", enB),
      locale: doc("Beweise", loc).replace("lang: en", "lang: de"),
      sectionIds: ["frontmatter:title", "proofs"],
    })!.batches[0].prompt
    expect(referenceOf(prompt, "proofs")).toBe(
      [
        "<OLD_ENGLISH>",
        "<!-- KEEP_BLOCK_0 -->\n\nThe cave story.\n\n<!-- KEEP_BLOCK_1 -->",
        "</OLD_ENGLISH>",
        "<EXISTING_TRANSLATION>",
        "<!-- KEEP_BLOCK_0 -->\n\nDie Höhlengeschichte.\n\n<!-- KEEP_BLOCK_1 -->",
        "</EXISTING_TRANSLATION>",
      ].join("\n")
    )
    expect(referenceOf(prompt, "frontmatter:title")).toContain(
      "<OLD_ENGLISH>\nProofs\n</OLD_ENGLISH>\n<EXISTING_TRANSLATION>\nBeweise\n"
    )
  })

  test("an unchanged unit the locale left in English is not offered for copying", () => {
    const p1 =
      "Ethereum is a decentralized network that runs smart contracts for anyone."
    const p2 =
      "Validators stake ether to secure the chain and earn rewards for doing so."
    const [p3a, p3b] = [
      "Fees are paid in gwei. They change with demand.",
      "Fees are paid in gwei. They change with network demand.",
    ]
    const l1 =
      "Ethereum ist ein dezentrales Netzwerk, das Smart Contracts für alle ausführt."
    const l3 =
      "Gebühren werden in Gwei bezahlt. Sie ändern sich mit der Nachfrage."
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body(p1, p2, p3a),
      englishB: body(p1, p2, p3b),
      locale: body(l1, p2, l3),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    const existing = referenceOf(prompt, "usage")!.split(
      "<EXISTING_TRANSLATION>"
    )[1]
    expect(existing).not.toContain(p2)
    expect(existing).toContain(TRANSLATE_ANEW_TAG)
    expect(existing).toContain(l3)
    expect(prompt).toContain(
      "was left untranslated (entirely in English), translate it"
    )
  })

  test("a section whose locale is old English carries none", () => {
    const body = (p: string) => `## Usage {#usage}\n\n${p}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body("Fees are paid in gwei. They change with demand."),
      englishB: body("Fees are paid in gwei. They change with network demand."),
      locale: body("Fees are paid in gwei. They change with demand. "),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    expect(prompt).not.toContain("<REFERENCE")
  })

  test("a locale section carrying the next section's text (#139) carries none", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body("Fees are paid in gwei. They change with demand."),
      englishB: body("Fees are paid in gwei. They change with network demand."),
      locale: body(
        "Gebühren werden in Gwei bezahlt. Sie ändern sich mit der Nachfrage.",
        "Dieser Absatz gehört zum nächsten Abschnitt, dessen Überschrift fehlt."
      ),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    expect(prompt).not.toContain("<REFERENCE")
  })

  test("a link target English changed is reference-only", () => {
    const body = (p: string) => `## Usage {#usage}\n\n${p}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body(
        "Read the [old guide](https://old.example.org/guide) for details. It is short."
      ),
      englishB: body(
        "Read the [new guide](https://new.example.org/guide) for more details. It is short."
      ),
      locale: body(
        "Lies den [alten Leitfaden](https://old.example.org/guide) für Details. Er ist kurz."
      ),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    const reference = referenceOf(prompt, "usage")!
    expect(reference).not.toContain("old.example.org")
    expect(reference).toContain(`](${REFERENCE_ONLY_TAG})`)
  })

  test("many modified sections keep their references within budget (review shape)", () => {
    // 30 sections, 8 modified, 20 sentences a paragraph, an 80-term glossary
    const words = Array.from(
      { length: 80 },
      (_, k) =>
        `term${String.fromCharCode(97 + (k % 26))}${String.fromCharCode(97 + Math.floor(k / 26))}word`
    )
    const glossary = new Map(words.map((w) => [w, `${w}-übersetzung-lang`]))
    const para = (seed: string, en: boolean) =>
      Array.from({ length: 20 }, (_, k) =>
        en
          ? `${seed} sentence number ${k} talks about ${words[(k * 7) % 80]} and staking rewards.`
          : `${seed} Satz Nummer ${k} spricht über ${words[(k * 7) % 80]} und Staking-Belohnungen.`
      ).join(" ")
    const ids = Array.from({ length: 30 }, (_, i) => `s${i}`)
    const changed = ids.filter((_, i) => i % 3 === 0 && i < 24)
    const file = (body: (i: number) => string) =>
      ids.map((id, i) => `## Head ${i} {#${id}}\n\n${body(i)}\n`).join("\n")
    const both = (i: number, en: boolean) =>
      `${para(`Alpha${i}`, en)}\n\n${para(`Beta${i}`, en)}`
    const planned = planIncrementalBatches({
      filePath: "x.md",
      fileType: "markdown",
      locale: "de",
      languageName: "German",
      englishAContent: file((i) => both(i, true)),
      englishContent: file((i) =>
        changed.includes(`s${i}`)
          ? `${para(`Alpha${i}`, true)} Extra.\n\n${para(`Beta${i}`, true)} More.`
          : both(i, true)
      ),
      localeContent: file((i) => both(i, false)),
      sectionIds: changed,
      glossaryTerms: glossary,
    })!
    expect(planned.overBudget).toBe(false)
    expect(planned.referenceSizes.size).toBe(changed.length)
  })

  test("a code fence is never marked to translate anew", () => {
    const fence = "```js\nconst x = 1 // one\n```"
    const enA = `Ethereum runs smart contracts for everyone on the network today.\n\n${fence}\n\nFees are paid in gwei. They change with demand.`
    const enB = enA.replace("with demand.", "with network demand.")
    const loc = `Ethereum führt heute Smart Contracts für alle im Netzwerk aus.\n\n${fence.replace("one", "eins")}\n\nGebühren werden in Gwei bezahlt. Sie ändern sich mit der Nachfrage.`
    const body = (p: string) => `## Usage {#usage}\n\n${p}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body(enA),
      englishB: body(enB),
      locale: body(loc),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    const existing = referenceOf(prompt, "usage")!.split(
      "<EXISTING_TRANSLATION>"
    )[1]
    expect(existing).toContain("<!-- CODE_BLOCK_0 -->")
    expect(existing).not.toContain(TRANSLATE_ANEW_TAG)
  })

  test("a changed unit whose locale lost a number is not offered", () => {
    const a = "A transfer costs 21000 gas on Mainnet when the network is quiet."
    const b = a.replace("when the network is quiet", "in most blocks")
    const l =
      "Eine Überweisung kostet auf dem Mainnet wenig Gas, wenn es ruhig ist."
    expect(liftUnchangedBlocks(b, a, l).reference?.existing).toBe(
      TRANSLATE_ANEW_TAG
    )
  })

  test("a unit beside an inserted paragraph is screened like any other", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const p1 =
      "Ethereum is a decentralized network that runs smart contracts for anyone."
    const l1 =
      "Ethereum ist ein dezentrales Netzwerk, das Smart Contracts für alle ausführt."
    const p2a =
      "Validators stake ether to secure the chain. A transfer costs 21000 gas on Mainnet."
    const p2b = p2a.replace("Mainnet.", "Mainnet today.")
    const p3 =
      "Gas prices change with network demand over time and across blocks."
    const l3 =
      "Gaspreise ändern sich mit der Nachfrage im Netzwerk über die Zeit und Blöcke."
    const inserted = "A brand new paragraph English inserted right here."
    const lost =
      "Validatoren setzen Ether ein, um die Chain zu sichern. Eine Überweisung kostet wenig Gas im Mainnet."
    for (const l2 of [p2a, lost]) {
      const prompt = plan({
        fileType: "markdown",
        englishA: body(p1, p2a, p3),
        englishB: body(p1, p2b, inserted, p3),
        locale: body(l1, l2, l3),
        sectionIds: ["usage"],
      })!.batches[0].prompt
      const reference = referenceOf(prompt, "usage")
      const existing = reference?.split("<EXISTING_TRANSLATION>")[1] ?? ""
      expect(existing).not.toContain(l2)
    }
  })

  test("an insert-only edit carries no reference", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const p1 =
      "Ethereum is a decentralized network that runs smart contracts for anyone."
    const p2 =
      "Fees are paid in gwei and they change with network demand over time."
    const l1 =
      "Ethereum ist ein dezentrales Netzwerk, das Smart Contracts für alle ausführt."
    const l2 =
      "Gebühren werden in Gwei bezahlt und ändern sich mit der Nachfrage im Netz."
    const prompt = plan({
      fileType: "markdown",
      englishA: body(p1, p2),
      englishB: body(p1, "A new paragraph English added here.", p2),
      locale: body(l1, l2),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    expect(prompt).toContain("KEEP_BLOCK_1")
    expect(prompt).not.toContain("<REFERENCE")
  })

  test("a delete-only edit carries no reference", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: body(
        "First paragraph stays the same here.",
        "Second paragraph is removed in the new version.",
        "Third paragraph stays the same too."
      ),
      englishB: body(
        "First paragraph stays the same here.",
        "Third paragraph stays the same too."
      ),
      locale: body(
        "Der erste Absatz bleibt hier gleich.",
        "Der zweite Absatz wird in der neuen Version entfernt.",
        "Der dritte Absatz bleibt ebenfalls gleich."
      ),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    expect(prompt).not.toContain("<REFERENCE")
    expect(prompt).not.toContain("Der zweite Absatz")
  })

  test("a changed unit whose locale copies the new English is not offered", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const p1 =
      "Ethereum is a decentralized network that runs smart contracts for anyone."
    const l1 =
      "Ethereum ist ein dezentrales Netzwerk, das Smart Contracts für alle ausführt."
    const p2a = "Stake ETH to help secure the network."
    const p2b =
      "Run a validator from home and earn rewards while you help keep Ethereum secure for everyone."
    const l2 = p2b.replace("everyone", "all users")
    const p3 =
      "Gas prices change with network demand over time and across blocks."
    const l3 =
      "Gaspreise ändern sich mit der Nachfrage im Netzwerk über die Zeit und Blöcke."
    const prompt = plan({
      fileType: "markdown",
      englishA: body(p1, p2a, p3),
      englishB: body(p1, p2b, p3),
      locale: body(l1, l2, l3),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    expect(referenceOf(prompt, "usage") ?? "").not.toContain(l2)
  })

  test("a reply that copies a stale number from the reference loses code", () => {
    const body = (heading: string, p: string) =>
      `## ${heading} {#stats}\n\n${p}\n`
    const sentence = (n: string) =>
      `There are ${n} validators. Staking is open to all.`
    const zh = (n: string) => `共有 ${n} 名验证者。质押向所有人开放。`
    // Old English, new English, then replies that pass and one that is flagged
    const cases: Array<[string, string, string[], string | null]> = [
      ["500,000", "1,000,000", ["1,000,000", "100万"], "500,000"],
      ["100,000", "1 million", ["100万"], null],
      ["10,000", "100,000", ["10万", "100,000"], null],
      ["1", "10,000", ["1万"], null],
      ["10", "1,000,000", ["10,00,000"], null],
    ]
    for (const [before, after, fresh, stale] of cases) {
      const planned = plan({
        fileType: "markdown",
        englishA: body("Stats", sentence(before)),
        englishB: body("Stats", sentence(after)),
        locale: body("统计", zh(before)),
        sectionIds: ["stats"],
      })!
      expect(planned.referenceSizes.has("stats")).toBe(true)
      for (const n of fresh)
        expect(planned.codeLoss!("stats", zh(n))).toBeNull()
      if (stale)
        expect(planned.codeLoss!("stats", zh(stale))?.detail).toContain(
          `number ${stale.replace(/,/g, "")} not in the English`
        )
    }
  })

  test("a bare URL in the reference leaves its trailing punctuation", () => {
    const sent = "Visit https://ethereum.org/en/staking/. It is new."
    expect(
      liftReferenceLinks(
        {
          english: "Visit https://ethereum.org/en/staking/. It is old.",
          existing: "https://ethereum.org/en/staking/。古い。",
        },
        sent
      ).existing
    ).toBe("https://ethereum.org/en/staking/。古い。")
    expect(
      liftReferenceLinks(
        { english: "", existing: "See https://old.example/staking." },
        sent
      ).existing
    ).toBe(`See ${REFERENCE_ONLY_TAG}.`)
  })

  test("a bare URL in the reference ends where CJK text starts", () => {
    const sent = "Visit https://ethereum.org/en/ to learn more. New tail."
    const { existing } = liftReferenceLinks(
      {
        english: "Visit https://ethereum.org/en/ to learn more. Old tail.",
        existing: "访问https://ethereum.org/en/了解更多。旧的结尾。",
      },
      sent
    )
    expect(existing).toBe("访问https://ethereum.org/en/了解更多。旧的结尾。")
    expect(
      liftReferenceLinks(
        { english: "", existing: "访问https://old.example/了解更多。" },
        sent
      ).existing
    ).toBe(`访问${REFERENCE_ONLY_TAG}了解更多。`)
  })

  test("a reply that copies a stale link from the reference loses code", () => {
    const body = (p: string) => `## Usage {#usage}\n\n${p}\n`
    const planned = plan({
      fileType: "markdown",
      englishA: body(
        "Read the [old guide](https://a.example/guide) for setup. Also see [the docs](https://a.example/guide) later."
      ),
      englishB: body(
        "Read the [new guide](https://b.example/guide) for the full setup. Also see [the docs](https://a.example/guide) later."
      ),
      locale: body(
        "Lies den [alten Leitfaden](https://a.example/guide) zur Einrichtung. Siehe auch [die Doku](https://a.example/guide) später."
      ),
      sectionIds: ["usage"],
    })!
    expect(planned.referenceSizes.has("usage")).toBe(true)
    const reply = (url: string) =>
      `Lies den [neuen Leitfaden](${url}) zur ganzen Einrichtung. Siehe auch [die Doku](https://a.example/guide) später.`
    expect(
      planned.codeLoss!("usage", reply("https://b.example/guide"))
    ).toBeNull()
    expect(
      planned.codeLoss!("usage", reply("https://a.example/guide"))?.detail
    ).toContain("https://a.example/guide")
  })

  test("a bare URL a reply runs into CJK text or punctuation is no stale link", () => {
    const body = (p: string) => `## Usage {#usage}\n\n${p}\n`
    const planned = plan({
      fileType: "markdown",
      englishA: body(
        "Visit https://ethereum.org/developers for the docs. It is short and very clear."
      ),
      englishB: body(
        "Visit https://ethereum.org/developers for the full docs. It is short and very clear."
      ),
      locale: body(
        "访问 https://ethereum.org/developers 查看文档。它简短而清晰，非常好读。"
      ),
      sectionIds: ["usage"],
    })!
    expect(planned.referenceSizes.has("usage")).toBe(true)
    for (const reply of [
      "访问https://ethereum.org/developers查看完整文档。它简短而清晰，非常好读。",
      "Besuche https://ethereum.org/developers. Es ist kurz.",
    ])
      expect(planned.codeLoss!("usage", reply)).toBeNull()
  })

  test("an indented list continuation left in English is not offered", () => {
    const body = (...p: string[]) => `## Usage {#usage}\n\n${p.join("\n\n")}\n`
    const item =
      "- Run a node to verify the chain yourself without trusting anyone."
    const continued =
      "    The client downloads every block and checks each transaction in it."
    const localeItem =
      "- Betreibe einen Knoten, um die Chain selbst ohne Vertrauen zu prüfen."
    const p2a =
      "Fees are paid in gwei. They change with demand on the network today."
    const l2 =
      "Gebühren werden in Gwei bezahlt. Sie ändern sich mit der Nachfrage im Netz heute."
    const prompt = plan({
      fileType: "markdown",
      englishA: body(`${item}\n\n${continued}`, p2a),
      englishB: body(
        `${item}\n\n${continued.replace("checks", "verifies")}`,
        p2a.replace("with demand", "with network demand")
      ),
      locale: body(`${localeItem}\n\n${continued}`, l2),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    const reference = referenceOf(prompt, "usage")
    expect(reference).not.toBeNull()
    const existing = reference!.split("<EXISTING_TRANSLATION>")[1]
    expect(existing).not.toContain(continued.trim())
    expect(existing).toContain(TRANSLATE_ANEW_TAG)
  })

  test("a section new in English carries none", () => {
    const prompt = plan({
      fileType: "markdown",
      englishA: doc("Proofs", enA),
      englishB: `${doc("Proofs", enA)}\n## Added {#added}\n\nNew text.\n`,
      locale: doc("Beweise", loc),
      sectionIds: ["added"],
    })!.batches[0].prompt
    expect(prompt).not.toContain("<REFERENCE")
    expect(prompt).not.toContain("REVISING")
  })
})

test.describe("reference normalization", () => {
  const fence = "```js\nconst x = 1 // one\n```"
  const enB = [
    "Call `foo()` now. See ![a diagram](./a.png).",
    "",
    fence,
    "",
    "Use `newName` too.",
  ].join("\n")
  const enA = [
    "Call `foo()` here. See ![a diagram](./a.png) and ![old](./old.png).",
    "",
    fence,
    "",
    "Use `oldName` too.",
  ].join("\n")
  const loc = [
    "Rufe `foo()` hier auf. Siehe ![ein Diagramm](./a.png) und ![alt](./old.png).",
    "",
    "```js\nconst x = 1 // eins\n```",
    "",
    "Nutze auch `oldName`.",
  ].join("\n")

  /** The section as the planner sends it, and its references lifted against it. */
  const lifted = () => {
    const { prose, blocks } = extractCodeFencesOnly(enB)
    const section = liftSectionProse(prose)
    return {
      sent: prose,
      section,
      reference: liftReference(
        { english: enA, existing: loc },
        section.prose,
        blocks,
        section.spans,
        section.images
      ),
    }
  }

  test("code and images the section carries take its placeholders", () => {
    const { reference } = lifted()
    expect(reference.english).toBe(
      [
        "Call <HTML-PLACEHOLDER-CODE-0 /> here. See <HTML-PLACEHOLDER-IMAGE-0>a diagram</HTML-PLACEHOLDER-IMAGE-0> and <HTML-PLACEHOLDER-REFERENCE-ONLY />.",
        "",
        "<!-- CODE_BLOCK_0 -->",
        "",
        "Use <HTML-PLACEHOLDER-REFERENCE-ONLY /> too.",
      ].join("\n")
    )
    expect(reference.existing).toBe(
      [
        "Rufe <HTML-PLACEHOLDER-CODE-0 /> hier auf. Siehe <HTML-PLACEHOLDER-IMAGE-0>ein Diagramm</HTML-PLACEHOLDER-IMAGE-0> und <HTML-PLACEHOLDER-REFERENCE-ONLY />.",
        "",
        "<!-- CODE_BLOCK_0 -->",
        "",
        "Nutze auch <HTML-PLACEHOLDER-REFERENCE-ONLY />.",
      ].join("\n")
    )
  })

  test("a fence English changed is reference-only on both sides", () => {
    const changed = enB.replace("const x = 1", "const x = 2")
    const { prose, blocks } = extractCodeFencesOnly(changed)
    const section = liftSectionProse(prose)
    const { english, existing } = liftReference(
      { english: enA, existing: loc },
      section.prose,
      blocks,
      section.spans,
      section.images
    )
    for (const text of [english, existing]) {
      expect(text).not.toContain("CODE_BLOCK")
      expect(text).not.toContain("const x")
      expect(text).toContain(`\n${REFERENCE_ONLY_TAG}\n`)
    }
  })

  test("repeated identical fences and images each take their own tag", () => {
    const twice = (s: string) => `${s}\n\n${s}`
    const en = twice("See ![a chart](./c.png) here.\n\n```js\nrun()\n```")
    const { prose, blocks } = extractCodeFencesOnly(en)
    const section = liftSectionProse(prose)
    const { english } = liftReference(
      { english: en.replaceAll("here", "there"), existing: en },
      section.prose,
      blocks,
      section.spans,
      section.images
    )
    for (const tag of [
      "<!-- CODE_BLOCK_0 -->",
      "<!-- CODE_BLOCK_1 -->",
      "<HTML-PLACEHOLDER-IMAGE-0>",
      "<HTML-PLACEHOLDER-IMAGE-1>",
    ])
      expect(english.split(tag)).toHaveLength(2)
  })

  test("a reply that copies a reference-only tag loses code", () => {
    const { sent, section } = lifted()
    const reply = section.prose.replace(
      "<HTML-PLACEHOLDER-CODE-1 />",
      REFERENCE_ONLY_TAG
    )
    expect(
      sectionCodeLoss(sent, reply, section.spans, section.images)?.markers
    ).toBeGreaterThan(0)
    expect(
      sectionCodeLoss(sent, section.prose, section.spans, section.images)
    ).toBe(null)
  })

  test("the planner sends references lifted, never raw code", () => {
    const doc = (body: string) => `## Usage {#usage}\n\n${body}\n`
    const prompt = plan({
      fileType: "markdown",
      englishA: doc(enA),
      englishB: doc(enB),
      locale: doc(loc),
      sectionIds: ["usage"],
    })!.batches[0].prompt
    const reference = referenceOf(prompt, "usage")!
    expect(reference).toContain("<HTML-PLACEHOLDER-CODE-0 />")
    expect(reference).not.toContain("`")
    expect(reference).not.toContain("./old.png")
    expect(reference).not.toContain("const x")
  })
})
