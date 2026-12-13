/**
 * Incremental runs ship text whose English did not change byte-identical to
 * the locale's committed translation. Strings come from the runs and review
 * fixes they caused: PR #20137 (a renamed JSON key shipped English) and PRs
 * #20149, #20155, #20158 (unchanged headings, component blocks and
 * sanitizer-touched values reworded).
 */

import { expect, test } from "@playwright/test"

import { renamedJsonEnglish, runGates } from "@/scripts/intl-pipeline/lib/gates"
import {
  carriedJsonValues,
  getLlmSectionIds,
  keepCommittedText,
  liftUnchangedBlocks,
  pipeline,
} from "@/scripts/intl-pipeline/pipeline"

const json = (o: Record<string, string>) => JSON.stringify(o, null, 2) + "\n"
const fail = () => {
  throw new Error("model must not be called")
}

// ---------------------------------------------------------------------------
// Bug A: a key English renamed with its text unchanged (PR #20137)
// ---------------------------------------------------------------------------

test.describe("renamed JSON key", () => {
  const SPLITS_EN =
    "Splits.org is a decentralized platform for easy, automated on-chain payment splitting and revenue sharing across multiple blockchains."
  const SPLITS_DE =
    "Splits.org ist eine dezentrale Plattform für die einfache, automatisierte Aufteilung von Onchain-Zahlungen und die Umsatzbeteiligung über mehrere Blockchains hinweg."
  const STAKING_EN =
    "Become a validator and help secure the future of Ethereum."
  const enA = json({
    "app-splitsorg-description": SPLITS_EN,
    "app-staking-launchpad-description": STAKING_EN,
  })
  const enB = json({
    "app-splits-protocol-description": SPLITS_EN,
    "app-staking-launchpad-description": STAKING_EN,
  })
  const deA = json({
    "app-splitsorg-description": SPLITS_DE,
    "app-staking-launchpad-description":
      "Werden Sie Validator und helfen Sie, die Zukunft von Ethereum zu sichern.",
  })

  test("carries the locale's value under the new key, without the model", () => {
    const out = JSON.parse(pipeline(enA, enB, deA, "json", fail))
    expect(out["app-splits-protocol-description"]).toBe(SPLITS_DE)
    expect(out).not.toHaveProperty("app-splitsorg-description")
  })

  test("is not sent to the model when the locale is known", () => {
    expect(getLlmSectionIds(enA, enB, "json", deA)).toEqual([])
  })

  test("is sent to the model when the locale has no value for it", () => {
    const deMissing = json({ "app-staking-launchpad-description": "x" })
    expect(getLlmSectionIds(enA, enB, "json", deMissing)).toEqual([
      "app-splits-protocol-description",
    ])
    expect(getLlmSectionIds(enA, enB, "json")).toEqual([
      "app-splits-protocol-description",
    ])
    const out = JSON.parse(
      pipeline(enA, enB, deMissing, "json", (_, en) => `[de] ${en}`)
    )
    expect(out["app-splits-protocol-description"]).toBe(`[de] ${SPLITS_EN}`)
  })

  test("removed keys sharing the English carry only when their values agree", () => {
    const a = json({ "old-1": SPLITS_EN, "old-2": SPLITS_EN })
    const b = json({ new: SPLITS_EN })
    const agree = json({ "old-1": SPLITS_DE, "old-2": SPLITS_DE })
    const differ = json({ "old-1": SPLITS_DE, "old-2": `${SPLITS_DE}!` })
    expect(carriedJsonValues(a, b, agree).get("new")).toBe(SPLITS_DE)
    expect(carriedJsonValues(a, b, differ).has("new")).toBe(false)
    expect(getLlmSectionIds(a, b, "json", differ)).toEqual(["new"])
  })

  test("a value the locale kept in English is carried, and the gate stays quiet", () => {
    const ens = "Ethereum Name Service"
    const [a, b] = [json({ "old-ens": ens }), json({ "new-ens": ens })]
    expect(carriedJsonValues(a, b, a).get("new-ens")).toBe(ens)
    expect(getLlmSectionIds(a, b, "json", a)).toEqual([])
    const out = pipeline(a, b, a, "json", fail)
    expect(JSON.parse(out)["new-ens"]).toBe(ens)
    expect(
      renamedJsonEnglish({
        destPath: "src/intl/de/x.json",
        fileType: "json",
        english: b,
        output: out,
        baseline: a,
        baselineEnglish: a,
        mode: "incremental",
      })
    ).toEqual([])
  })

  test("the gate stays quiet when the locale kept the English under one removed key", () => {
    const [a, b] = [
      json({ r1: "Uniswap", r2: "Uniswap" }),
      json({ n: "Uniswap" }),
    ]
    const de = json({ r1: "Uniswap", r2: "Uniswap-Protokoll" })
    expect(carriedJsonValues(a, b, de).has("n")).toBe(false)
    expect(
      renamedJsonEnglish({
        destPath: "src/intl/de/x.json",
        fileType: "json",
        english: b,
        output: pipeline(a, b, de, "json", (_, en) => en),
        baseline: de,
        baselineEnglish: a,
        mode: "incremental",
      })
    ).toEqual([])
  })

  test("the gate fails a renamed key shipped in English", async () => {
    const shippedEnglish = json({
      "app-splits-protocol-description": SPLITS_EN,
      "app-staking-launchpad-description":
        "Werden Sie Validator und helfen Sie, die Zukunft von Ethereum zu sichern.",
    })
    const input = {
      destPath: "src/intl/de/page-app-descriptions.json",
      fileType: "json" as const,
      english: enB,
      output: shippedEnglish,
      baseline: deA,
      baselineEnglish: enA,
      mode: "incremental" as const,
    }
    expect(renamedJsonEnglish(input)).toEqual([
      "json-renamed-english: app-splits-protocol-description",
    ])
    expect((await runGates(input)).failures).toContain(
      "structure json-renamed-english: app-splits-protocol-description"
    )
    const carried = pipeline(enA, enB, deA, "json", fail)
    expect(renamedJsonEnglish({ ...input, output: carried })).toEqual([])
  })
})

// ---------------------------------------------------------------------------
// Bug B: unchanged units reworded
// ---------------------------------------------------------------------------

test.describe("unchanged heading in a changed section", () => {
  const enA = `## Private writes prevent censorship and transaction leakage {#private-writes}

Old paragraph.
`
  const enB = enA.replace("Old paragraph.", "New paragraph.")
  const deA = `## Private Schreibzugriffe verhindern Zensur und das Durchsickern von Transaktionen {#private-writes}

Alter Absatz.
`

  test("keeps the locale's heading when the model rewords it (PR #20158)", () => {
    const out = pipeline(
      enA,
      enB,
      deA,
      "markdown",
      () =>
        "## Private Schreibzugriffe verhindern Zensur und das Durchsickern von Transaktionsdaten {#private-writes}\n\nNeuer Absatz."
    )
    expect(out).toContain(
      "## Private Schreibzugriffe verhindern Zensur und das Durchsickern von Transaktionen {#private-writes}"
    )
    expect(out).toContain("Neuer Absatz.")
  })

  const section = (h: string) => `${h}\n\nOld.\n`
  const changed = (h: string) => `${h}\n\nNew.\n`

  test("a locale heading in English with other casing is not restored", () => {
    const h = "## Staking pools: an overview {#pools}"
    const out = pipeline(
      section(h),
      changed(h),
      section("## Staking Pools: An Overview {#pools}"),
      "markdown",
      () => "## ステーキングプール：概要 {#pools}\n\n新しい。"
    )
    expect(out).toContain("## ステーキングプール：概要 {#pools}")
  })

  test("a German compound of English words takes the model's heading", () => {
    const h = "## Ethereum staking pools {#pools}"
    const out = pipeline(
      section(h),
      changed(h),
      section("## Ethereum-Staking-Pools {#pools}"),
      "markdown",
      () => "## Staking-Pools für Ethereum {#pools}\n\nNeu."
    )
    expect(out).toContain("## Staking-Pools für Ethereum {#pools}")
  })

  test("a title-cased English heading is not restored (Non-Fungible Tokens)", () => {
    const h = "## Non-fungible tokens {#nft}"
    const out = pipeline(
      section(h),
      changed(h),
      section("## Non-Fungible Tokens {#nft}"),
      "markdown",
      () => "## Nicht-fungible Token {#nft}\n\nNeu."
    )
    expect(out).toContain("## Nicht-fungible Token {#nft}")
  })

  const heads: Array<[string, string, string]> = [
    ["What is Ethereum?", "What is Ethereum", "Was ist Ethereum?"],
    [
      "How does staking work?",
      "How staking works",
      "Wie funktioniert Staking?",
    ],
    ["Staking pools", "Staking pools overview", "Staking-Pools"],
  ]
  for (const [en, locale, reply] of heads)
    test(`a locale heading in other English wording is not restored: ${locale}`, () => {
      const h = (t: string) => `## ${t} {#h}`
      const out = pipeline(
        section(h(en)),
        changed(h(en)),
        section(h(locale)),
        "markdown",
        () => `${h(reply)}\n\nNeu.`
      )
      expect(out).toContain(h(reply))
    })

  test("a locale heading with other numbers is not restored", () => {
    const h = "## Top 10 wallets {#top}"
    const out = pipeline(
      section(h),
      changed(h),
      section("## Die 5 besten Wallets {#top}"),
      "markdown",
      () => "## Die 10 besten Wallets {#top}\n\nNeu."
    )
    expect(out).toContain("## Die 10 besten Wallets {#top}")
  })
})

test.describe("units lifted before the model sees a changed section", () => {
  const CARD_EN =
    '<ExpandableCard title="Can quantum computers steal my ETH today?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">'
  const CARD_ES =
    '<ExpandableCard title="¿Pueden las computadoras cuánticas robar mi ETH hoy?" eventCategory="/roadmap/security" eventName="clicked can quantum computers steal my ETH today?">'
  const BUTTON_EN =
    '<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">More on quantum resistance</ButtonLink>'
  const BUTTON_ES =
    '<ButtonLink variant="outline" href="/roadmap/security/quantum-resistance/">Más sobre la resistencia cuántica</ButtonLink>'
  const section = (para: string, card: string, body: string, button: string) =>
    `${para}\n\n${card}\n\n${body}\n\n</ExpandableCard>\n\n${button}`
  const BODY_EN =
    "No. No quantum computer today can break Ethereum's cryptography. For now, there is nothing you need to do."
  const BODY_ES =
    "No. Ninguna computadora cuántica actual puede romper la criptografía de Ethereum. Por ahora, no hay nada que deba hacer."

  test("component tags and attributes whose English is unchanged are kept (PR #20149)", () => {
    const enA = section(
      "EIP-8141 is being considered for the Hegotá upgrade.",
      CARD_EN,
      BODY_EN,
      BUTTON_EN
    )
    const enB = section(
      "[Frame Transactions (EIP-8141)](https://eips.ethereum.org/EIPS/eip-8141) are scheduled for inclusion in Hegotá.",
      CARD_EN,
      BODY_EN,
      BUTTON_EN
    )
    const esA = section(
      "EIP-8141 se está considerando para la actualización Hegotá.",
      CARD_ES,
      BODY_ES,
      BUTTON_ES
    )
    const { kept } = liftUnchangedBlocks(enB, enA, esA)
    expect(kept).toEqual([CARD_ES, BODY_ES, BUTTON_ES])
  })

  test("a paragraph whose CJK translation joins digits to letters is kept", () => {
    const en =
      "In March 2026, Google Quantum AI published research estimating that breaking 256-bit elliptic curve cryptography (the type Ethereum uses for account signatures) could require roughly 1,200 logical qubits. Google has set a 2029 internal deadline for migrating its own systems to post-quantum cryptography."
    const ja =
      "2026年3月、Google Quantum AIは、256ビットの楕円曲線暗号（イーサリアムがアカウント署名に使用しているタイプ）を破るには、およそ1,200の論理量子ビットが必要になる可能性があると推定する研究を発表しました。Googleは、自社のシステムをポスト量子暗号技術に移行するための社内期限を2029年に設定しています。"
    const { kept } = liftUnchangedBlocks(
      `New intro.\n\n${en}`,
      `Old intro.\n\n${en}`,
      `古い導入。\n\n${ja}`
    )
    expect(kept).toEqual([ja])
  })

  test("a paragraph whose locale lost a number is not kept", () => {
    const en = "Google has set a 2029 internal deadline."
    const { kept } = liftUnchangedBlocks(
      `New intro.\n\n${en}`,
      `Old intro.\n\n${en}`,
      `Alte Einleitung.\n\nGoogle hat eine interne Frist gesetzt.`
    )
    expect(kept).toEqual([])
  })

  test("short paragraphs in another order in the locale are not kept", () => {
    const { kept } = liftUnchangedBlocks(
      "Wallets hold keys.\n\nNodes run client software.",
      "Wallets hold keys.\n\nNodes run clients.",
      "Knoten betreiben Clients.\n\nWallets verwahren Schlüssel."
    )
    expect(kept).toEqual([])
  })

  test("a word both swapped units share proves no order", () => {
    const short = "Ethereum is a network."
    const long = (n: string) =>
      `Ethereum has ${n} applications built by a large community of developers worldwide.`
    const { kept } = liftUnchangedBlocks(
      `${short}\n\n${long("thousands of")}`,
      `${short}\n\n${long("many")}`,
      "Ethereum tiene muchas aplicaciones creadas por una gran comunidad de desarrolladores en todo el mundo.\n\nEthereum es una red."
    )
    expect(kept).toEqual([])
  })

  test("a word both swapped list items share proves no order", () => {
    const item = (n: string) =>
      `- Ethereum is used by ${n} developers to build decentralized apps worldwide today`
    const { kept } = liftUnchangedBlocks(
      `- Ethereum wallets\n${item("millions of")}`,
      `- Ethereum wallets\n${item("many")}`,
      "- Ethereum es usado por muchos desarrolladores para crear aplicaciones descentralizadas en todo el mundo hoy\n- Billeteras de Ethereum"
    )
    expect(kept).toEqual([])
  })

  test("a short paragraph swapped with a long one in the locale is not kept", () => {
    const long =
      "Wallets hold the keys that control your accounts and your funds today."
    const { kept } = liftUnchangedBlocks(
      `Nodes run client software.\n\n${long}`,
      `Nodes run clients.\n\n${long}`,
      "ウォレットは、あなたのアカウントと資金を管理する鍵を保持します。\n\nノードはクライアントを実行します。"
    )
    expect(kept).toEqual([])
  })

  test("a German paragraph of English compounds is kept (PQ-Signaturaggregation)", () => {
    const en = "Full PQ signature aggregation and PQ-safe blob commitments."
    const de =
      "Vollständige PQ-Signaturaggregation und PQ-sichere Blob-Commitments."
    const { kept } = liftUnchangedBlocks(
      `PQ key registry, introduced later than expected by client teams.\n\n${en}`,
      `PQ key registry, introduced by the client teams in the next fork.\n\n${en}`,
      `PQ-Schlüsselregistrierung, von den Client-Teams im nächsten Fork eingeführt.\n\n${de}`
    )
    expect(kept).toEqual([de])
  })

  test("a table with a changed row goes to the model whole", () => {
    const enA =
      "| Term | Meaning |\n|---|---|\n| Block | A batch of transactions |\n| Node | A computer running a client |"
    const enB = enA.replace(
      "A computer running a client",
      "A machine running client software"
    )
    const zh =
      "| 术语 | 含义 |\n|---|---|\n| 节点 | 运行客户端的计算机 |\n| 区块 | 一批交易 |"
    expect(liftUnchangedBlocks(enB, enA, zh)).toEqual({ prose: enB, kept: [] })
  })
})

test.describe("unchanged sentences inside a changed unit", () => {
  // In a block or value English changed, every sentence is the model's reply
  test("go with the model's reply in markdown and JSON", () => {
    const md = (p: string) => `## S {#s}\n\n${p}\n`
    const reply = "Die Wallet ist neu. Sie ist kostenlos nutzbar."
    expect(
      pipeline(
        md("The wallet is new. The client is old. It is free to use."),
        md("The wallet is new. It is free to use."),
        md("Die Wallet ist neu. Der Client ist alt. Er ist kostenlos nutzbar."),
        "markdown",
        () => md(reply).trim()
      )
    ).toContain(reply)
    const out = JSON.parse(
      pipeline(
        json({ k: "Fees are 5 gwei. Blocks take 12 seconds." }),
        json({ k: "Fees are 5 gwei. Blocks take 15 seconds." }),
        json({ k: "Gebühren betragen 5 gwei. Blöcke dauern 12 Sekunden." }),
        "json",
        () => "Die Gebühren liegen bei 5 gwei. Blöcke dauern 15 Sekunden."
      )
    )
    expect(out.k).toBe(
      "Die Gebühren liegen bei 5 gwei. Blöcke dauern 15 Sekunden."
    )
  })
})

test.describe("sanitizer edits to committed text", () => {
  const BRIDGE = "page-community-support-bridge-tokens"
  const enBridge = json({ [BRIDGE]: "How to bridge tokens to layer 2" })

  test("a JSON value whose English is unchanged keeps its committed form (PR #20149)", () => {
    const committed = json({
      [BRIDGE]: "Cómo puentear tokens a la capa 2 (l2)",
    })
    const sanitized = json({
      [BRIDGE]: "Cómo puentear tokens a la capa 2 (L2)",
    })
    expect(
      keepCommittedText(
        "json",
        committed,
        sanitized,
        committed,
        enBridge,
        enBridge
      )
    ).toBe(committed)
  })

  test("a JSON value whose English changed keeps the sanitizer's fix, even when the model echoed the old one", () => {
    const enA = json({ [BRIDGE]: "Bridge tokens to layer 2 (l2)." })
    const enB = json({ [BRIDGE]: "Bridge tokens to layer 2 (L2)." })
    const echoed = json({ [BRIDGE]: "Tokens auf Layer 2 (l2) überbrücken." })
    const sanitized = json({ [BRIDGE]: "Tokens auf Layer 2 (L2) überbrücken." })
    expect(keepCommittedText("json", echoed, sanitized, echoed, enA, enB)).toBe(
      sanitized
    )
  })

  test("a markdown line whose English changed keeps the sanitizer's fix", () => {
    const md = (p: string) => `## Bridges {#bridges}\n\n${p}\n`
    const enA = md("Bridge tokens to layer 2 (l2).")
    const enB = md("Bridge tokens to layer 2 (L2).")
    const echoed = md("Tokens auf Layer 2 (l2) überbrücken.")
    const sanitized = md("Tokens auf Layer 2 (L2) überbrücken.")
    expect(
      keepCommittedText("markdown", echoed, sanitized, echoed, enA, enB)
    ).toBe(sanitized)
  })

  test("committed frontmatter keeps its quoting, a changed line keeps the fix (PR #20149)", () => {
    const fm = `---
title: Common misconceptions about Ethereum
description: Clearing up the most common misunderstandings about how Ethereum works.
---

`
    const enA = `${fm}## A {#a}\n\nOld text.\n`
    const enB = `${fm}## A {#a}\n\nNew text: more.\n`
    const committed = `---
title: Časté mylné představy o Ethereu
description: Objasnění nejčastějších nedorozumění o tom, jak Ethereum funguje.
---

## A {#a}

Starý text.
`
    const before = committed.replace("Starý text.", "Nový text: více.")
    const after = before
      .replace(
        "title: Časté mylné představy o Ethereu",
        'title: "Časté mylné představy o Ethereu"'
      )
      .replace(
        "description: Objasnění nejčastějších nedorozumění o tom, jak Ethereum funguje.",
        'description: "Objasnění nejčastějších nedorozumění o tom, jak Ethereum funguje."'
      )
      .replace("Nový text: více.", "Nový text — více.")
    expect(
      keepCommittedText("markdown", before, after, committed, enA, enB)
    ).toBe(before.replace("Nový text: více.", "Nový text — více."))
  })

  test("an unchanged block in a changed section keeps its committed form", () => {
    const enA = "## A {#a}\n\nLayer 2 (l2) is cheap.\n\nOld.\n"
    const enB = "## A {#a}\n\nLayer 2 (l2) is cheap.\n\nNew.\n"
    const committed = "## A {#a}\n\nLayer 2 (l2) ist günstig.\n\nAlt.\n"
    const before = committed.replace("Alt.", "Neu.")
    const after = before.replace("(l2)", "(L2)")
    expect(
      keepCommittedText("markdown", before, after, committed, enA, enB)
    ).toBe(before)
  })

  test("a real fix on an unchanged JSON key stands (ICU apostrophe)", () => {
    const en = json({ k: "You will receive the {amount} ETH" })
    const committed = json({ k: "Riceverai l'{amount} ETH" })
    const fixed = json({ k: "Riceverai l''{amount} ETH" })
    expect(keepCommittedText("json", committed, fixed, committed, en, en)).toBe(
      fixed
    )
  })

  test("a real fix on an unchanged markdown line stands (translated href)", () => {
    const en = "## A {#a}\n\nSee [wallets](/wallets/).\n"
    const committed = "## A {#a}\n\nSiehe [Wallets](/de/brieftaschen/).\n"
    const fixed = "## A {#a}\n\nSiehe [Wallets](/wallets/).\n"
    expect(
      keepCommittedText("markdown", committed, fixed, committed, en, en)
    ).toBe(fixed)
  })

  test("quoting a frontmatter value YAML needs quoted stands", () => {
    const fm = (t: string, d: string) =>
      `---\ntitle: ${t}\ndescription: ${d}\n---\n\nBody.\n`
    const enA = fm("Wallets compared #2026", "Old")
    const enB = fm("Wallets compared #2026", "New")
    const base = fm("Wallets im Vergleich #2026", "Alt")
    const before = fm("Wallets im Vergleich #2026", "Neu")
    const after = fm('"Wallets im Vergleich #2026"', "Neu")
    expect(keepCommittedText("markdown", before, after, base, enA, enB)).toBe(
      after
    )
  })

  test("quoting a frontmatter value YAML would type differently stands", () => {
    const en = "---\ntitle: Hello\nlang: en\nsidebarDepth: 2\n---\n\nBody.\n"
    const base =
      "---\ntitle: Hallo\nlang: de\nsidebarDepth: 2\n---\n\nKörper.\n"
    const after = base.replace("sidebarDepth: 2", 'sidebarDepth: "2"')
    expect(keepCommittedText("markdown", base, after, base, en, en)).toBe(after)
  })

  for (const [label, unquoted, quoted] of [
    ["an empty value", "description:", 'description: ""'],
    ["a base-60 value", "duration: 1:30", 'duration: "1:30"'],
  ])
    test(`quoting ${label} in frontmatter stands`, () => {
      const en = `---\ntitle: Hello\n${unquoted}\n---\n\nBody.\n`
      const base = `---\ntitle: Hallo\n${unquoted}\n---\n\nKörper.\n`
      const after = base.replace(unquoted, quoted)
      expect(keepCommittedText("markdown", base, after, base, en, en)).toBe(
        after
      )
    })

  test("a brand's case inside parentheses stands (Github)", () => {
    const en = "## A {#a}\n\nSource code (GitHub).\n"
    const committed = "## A {#a}\n\nQuellcode (Github).\n"
    const fixed = "## A {#a}\n\nQuellcode (GitHub).\n"
    expect(
      keepCommittedText("markdown", committed, fixed, committed, en, en)
    ).toBe(fixed)
  })

  test("parenthesized case inside a URL stands", () => {
    const en =
      "## A {#a}\n\nSee [Mercury](https://en.wikipedia.org/wiki/Mercury_(planet)).\n"
    const committed =
      "## A {#a}\n\nSiehe [Merkur](https://en.wikipedia.org/wiki/Mercury_(PLANET)).\n"
    const fixed = committed.replace("(PLANET)", "(planet)")
    expect(
      keepCommittedText("markdown", committed, fixed, committed, en, en)
    ).toBe(fixed)
  })

  test("a repeated section id counts as changed", () => {
    const enA = "## FAQ {#faq}\n\nA (l2).\n\n## FAQ {#faq}\n\nB (l2).\n"
    const enB = enA.replace("B (l2).", "B2 (l2).")
    const base = "## FAQ {#faq}\n\nA-de (l2).\n\n## FAQ {#faq}\n\nB-de (l2).\n"
    const after = base.replaceAll("(l2)", "(L2)")
    expect(keepCommittedText("markdown", base, after, base, enA, enB)).toBe(
      after
    )
  })

  test("a value carried under a renamed key keeps its committed form", () => {
    const enA = json({ "old-key": "Bridge to layer 2" })
    const enB = json({ "new-key": "Bridge to layer 2" })
    const committed = json({ "old-key": "Brücke zu Layer 2 (l2)" })
    const before = json({ "new-key": "Brücke zu Layer 2 (l2)" })
    const sanitized = json({ "new-key": "Brücke zu Layer 2 (L2)" })
    expect(
      keepCommittedText("json", before, sanitized, committed, enA, enB)
    ).toBe(before)
  })

  test("a fresh translation equal to a removed key's value keeps the fix", () => {
    const enA = json({ old: "Old text", a: "Bridge" })
    const enB = json({ a: "Bridge", b: "New text" })
    const committed = json({ old: "Neu (l2)", a: "Brücke (l2)" })
    const before = json({ a: "Brücke (l2)", b: "Neu (l2)" })
    const sanitized = json({ a: "Brücke (L2)", b: "Neu (L2)" })
    expect(
      JSON.parse(
        keepCommittedText("json", before, sanitized, committed, enA, enB)
      )
    ).toEqual({ a: "Brücke (l2)", b: "Neu (L2)" })
  })

  test("a new line equal to a committed line elsewhere keeps the fix", () => {
    const enA = "## A {#a}\n\nOld (l2).\n\n## B {#b}\n\nText.\n"
    const enB = "## A {#a}\n\nOld (l2).\n\n## B {#b}\n\nOld (l2).\n"
    const baseline = "## A {#a}\n\nAlt (l2).\n\n## B {#b}\n\nText.\n"
    const before = "## A {#a}\n\nAlt (l2).\n\n## B {#b}\n\nAlt (l2).\n"
    const after = "## A {#a}\n\nAlt (L2).\n\n## B {#b}\n\nAlt (L2).\n"
    expect(
      keepCommittedText("markdown", before, after, baseline, enA, enB)
    ).toBe("## A {#a}\n\nAlt (l2).\n\n## B {#b}\n\nAlt (L2).\n")
  })

  test("a dropped and an added line are not paired by position", () => {
    const text = "## A {#a}\n\nX\nY\nZ\n"
    const after = "## A {#a}\n\nY\nZ\nW\n"
    expect(keepCommittedText("markdown", text, after, text, text, text)).toBe(
      after
    )
  })

  test("code fence lines keep the sanitizer's edit", () => {
    const committed = "## A {#a}\n\n```js\nconst x = 1\n```\n"
    const after = committed.replace("const x = 1", "const x = 2")
    expect(
      keepCommittedText(
        "markdown",
        committed,
        after,
        committed,
        committed,
        committed
      )
    ).toBe(after)
  })
})
