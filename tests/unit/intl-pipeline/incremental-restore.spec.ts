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
  substituteUrls,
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

  test("a parenthesized digit-bearing acronym's case fix is reverted ((erc20), (l2s))", () => {
    const en = json({ [BRIDGE]: "ERC20 tokens on layer 2s" })
    const committed = json({ [BRIDGE]: "Tokens (erc20) en capas 2 (l2s)" })
    const sanitized = json({ [BRIDGE]: "Tokens (ERC20) en capas 2 (L2s)" })
    expect(
      keepCommittedText("json", committed, sanitized, committed, en, en)
    ).toBe(committed)
  })

  test("a hyphenated acronym's case fix stands on unchanged text (Eip-7702)", () => {
    const en = json({ [BRIDGE]: "EIP-7702 lets accounts delegate" })
    const committed = json({ [BRIDGE]: "Eip-7702 permite delegar cuentas" })
    const sanitized = json({ [BRIDGE]: "EIP-7702 permite delegar cuentas" })
    expect(
      keepCommittedText("json", committed, sanitized, committed, en, en)
    ).toBe(sanitized)
  })

  test("a digit-bearing acronym's case fix outside parentheses stands on unchanged text (Eth2)", () => {
    const en = json({ [BRIDGE]: 'Scammers sold fake "ETH2" tokens' })
    const committed = json({
      [BRIDGE]: 'Los estafadores vendían tokens "Eth2" falsos',
    })
    const sanitized = json({
      [BRIDGE]: 'Los estafadores vendían tokens "ETH2" falsos',
    })
    expect(
      keepCommittedText("json", committed, sanitized, committed, en, en)
    ).toBe(sanitized)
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

// ---------------------------------------------------------------------------
// Queue 66: unchanged list items reworded (PR #20194, transactions; PR #20183,
// te why-build-on-ethereum). Loose list items are blocks of their own; the
// lift rejected them on link order, code-heavy length ratios and numbers glued
// to a locale suffix.
// ---------------------------------------------------------------------------

test.describe("unchanged list items of a changed list", () => {
  const INTRO_EN =
    "Based on the `TransactionType` value, a transaction can be classified as:"
  const TYPE1_EN =
    "2. **Type 1 Transactions:** Introduced in [EIP-2930](https://eips.ethereum.org/EIPS/eip-2930) as part of Ethereum's [Berlin Upgrade](/ethereum-forks/#berlin), these transactions include an `accessList` parameter. This list specifies addresses and storage keys the transaction expects to access, helping to potentially reduce [gas](/developers/docs/gas/) costs for complex transactions involving smart contracts. EIP-1559 fee market changes are not included in Type 1 transactions. Type 1 transactions also include a `yParity` parameter, which can either be `0x0` or `0x1`, indicating the parity of the y-value of the secp256k1 signature. They are identified by starting with the byte `0x01`, and their TransactionType value is `0x1`."
  const TYPE2_EN =
    "3. **Type 2 Transactions**, commonly referred to as EIP-1559 transactions, are transactions introduced in [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559), in Ethereum's [London Upgrade](/ethereum-forks/#london). They have become the standard transaction type on the Ethereum network. These transactions introduce a new fee market mechanism that improves predictability by separating the transaction fee into a base fee and a priority fee. They start with the byte `0x02` and include fields such as `maxPriorityFeePerGas` and `maxFeePerGas`. Type 2 transactions are now the default due to their flexibility and efficiency, especially favored during periods of high network congestion for their ability to help users manage transaction fees more predictably. The TransactionType value for these transactions is `0x2`."
  const TYPE4_A =
    "5. **Type 4 Transactions** were introduced in [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) as part of Ethereum’s [Pectra Upgrade](/roadmap/pectra/). These transactions are designed to be forward-compatible with account abstraction. They allow EOAs to temporarily behave like smart contract accounts without compromising their original functionality. They include an `authorization_list` parameter, which specifies the smart contract to which the EOA delegates its authority. After the transaction, the EOA’s code field will have the address of the delegated smart contract."
  const TYPE4_B = TYPE4_A.replace(
    "temporarily behave like smart contract accounts without",
    "behave like smart contract accounts, until the delegation is changed or cleared, without"
  )
  const enA = [INTRO_EN, TYPE1_EN, TYPE2_EN, TYPE4_A].join("\n\n")
  const enB = [INTRO_EN, TYPE1_EN, TYPE2_EN, TYPE4_B].join("\n\n")

  const INTRO_TR =
    "`TransactionType` değerine bağlı olarak, bir işlem şu şekilde sınıflandırılabilir:"
  const TYPE1_TR =
    "2. **Tip 1 İşlemler:** Ethereum'un [Berlin Güncellemesi](/ethereum-forks/#berlin)'nin bir parçası olarak [EIP-2930](https://eips.ethereum.org/EIPS/eip-2930)'da tanıtılan bu işlemler, bir `accessList` parametresi içerir. Bu liste, işlemin erişmeyi beklediği adresleri ve depolama anahtarlarını belirterek, akıllı sözleşmeleri içeren karmaşık işlemler için [gaz](/developers/docs/gas/) maliyetlerini potansiyel olarak azaltmaya yardımcı olur. EIP-1559 ücret piyasası değişiklikleri Tip 1 işlemlere dahil değildir. Tip 1 işlemler ayrıca, secp256k1 imzasının y-değerinin paritesini gösteren, `0x0` veya `0x1` olabilen bir `yParity` parametresi içerir. `0x01` baytı ile başlayarak tanımlanırlar ve TransactionType değerleri `0x1` şeklindedir."
  const TYPE2_TR =
    "3. **Tip 2 İşlemler**, yaygın olarak EIP-1559 işlemleri olarak adlandırılır, Ethereum'un [London Güncellemesi](/ethereum-forks/#london)'nde [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559) ile tanıtılan işlemlerdir. Ethereum ağındaki standart işlem türü haline gelmişlerdir. Bu işlemler, işlem ücretini bir taban ücret ve bir öncelik ücreti olarak ayırarak öngörülebilirliği artıran yeni bir ücret piyasası mekanizması sunar. `0x02` baytı ile başlarlar ve `maxPriorityFeePerGas` ile `maxFeePerGas` gibi alanları içerirler. Tip 2 işlemler, esneklikleri ve verimlilikleri nedeniyle artık varsayılandır ve özellikle yüksek ağ tıkanıklığı dönemlerinde kullanıcıların işlem ücretlerini daha öngörülebilir bir şekilde yönetmelerine yardımcı olma yetenekleri nedeniyle tercih edilirler. Bu işlemler için TransactionType değeri `0x2` şeklindedir."
  const TYPE4_TR =
    "5. **Tip 4 İşlemler**, Ethereum'un [Pectra Güncellemesi](/roadmap/pectra/)'nin bir parçası olarak [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702)'de tanıtıldı. Bu işlemler, hesap soyutlama ile ileriye dönük uyumlu olacak şekilde tasarlanmıştır. EOA'ların orijinal işlevselliklerinden ödün vermeden geçici olarak akıllı sözleşme hesapları gibi davranmalarına olanak tanırlar. EOA'nın yetkisini devrettiği akıllı sözleşmeyi belirten bir `authorization_list` parametresi içerirler. İşlemden sonra, EOA'nın kod alanı devredilen akıllı sözleşmenin adresine sahip olacaktır."

  test("items whose links the locale wrote in another order are kept (tr)", () => {
    const tr = [INTRO_TR, TYPE1_TR, TYPE2_TR, TYPE4_TR].join("\n\n")
    const { prose, kept } = liftUnchangedBlocks(enB, enA, tr)
    expect(kept).toEqual([INTRO_TR, TYPE1_TR, TYPE2_TR])
    expect(prose).toContain(TYPE4_B)
  })

  test("items the locale has in another order are not kept", () => {
    const tr = [INTRO_TR, TYPE2_TR, TYPE1_TR, TYPE4_TR].join("\n\n")
    expect(liftUnchangedBlocks(enB, enA, tr).kept).toEqual([INTRO_TR])
  })

  test("items sharing one set of links keep them only in English order", () => {
    const item = (n: string, rest: string) =>
      `${n}. See [fees](/gas/) and [blocks](/blocks/) ${rest}`
    const a = [
      item("1", "for a full account of what a transaction costs today."),
      item("2", "for how a block packs those transactions together."),
      "3. Old last item about clients, nodes and the network.",
    ].join("\n\n")
    const b = a.replace("Old last item", "New last item")
    const de = [
      "1. Siehe [Blöcke](/blocks/) und [Gebühren](/gas/) für eine vollständige Darstellung der heutigen Transaktionskosten.",
      "2. Siehe [Gebühren](/gas/) und [Blöcke](/blocks/) dazu, wie ein Block diese Transaktionen bündelt.",
      "3. Alter letzter Punkt über Clients, Knoten und das Netzwerk.",
    ].join("\n\n")
    // Item 1's links swapped: both items carry the same set, so order must prove it
    expect(liftUnchangedBlocks(b, a, de).kept).toEqual([de.split("\n\n")[1]])
  })

  test("a list of code-heavy items does not break the length check (zh)", () => {
    const fieldsEn =
      "- `TransactionType` - a number between 0 and 0x7f, for a total of 128 possible transaction types.\n- `TransactionPayload` - an arbitrary byte array defined by the transaction type."
    const fieldsZh =
      "- `TransactionType` - 0 到 0x7f 之间的数字，总共有 128 种可能的交易类型。\n- `TransactionPayload` - 由交易类型定义的任意字节数组。"
    const type1Zh =
      "2. **类型 1 交易：** 在 [EIP-2930](https://eips.ethereum.org/EIPS/eip-2930) 中引入，作为以太坊[柏林升级](/ethereum-forks/#berlin)的一部分，这些交易包含一个 `accessList` 参数。此列表指定了交易期望访问的地址和存储键，有助于潜在地降低涉及智能合约的复杂交易的 [Gas](/developers/docs/gas/) 成本。EIP-1559 费用市场变化不包含在类型 1 交易中。类型 1 交易还包含一个 `yParity` 参数，它可以是 `0x0` 或 `0x1`，指示 secp256k1 签名的 y 值的奇偶性。它们通过以字节 `0x01` 开头来识别，其 TransactionType 值为 `0x1`。"
    const type2Zh =
      "3. **类型 2 交易**，通常被称为 EIP-1559 交易，是在以太坊的[伦敦升级](/ethereum-forks/#london)中通过 [EIP-1559](https://eips.ethereum.org/EIPS/eip-1559) 引入的交易。它们已成为以太坊网络上的标准交易类型。这些交易引入了一种新的费用市场机制，通过将交易费分为基础费用和优先费来提高可预测性。它们以字节 `0x02` 开头，并包含 `maxPriorityFeePerGas` 和 `maxFeePerGas` 等字段。由于其灵活性和效率，类型 2 交易现在是默认的，特别是在网络高度拥堵期间受到青睐，因为它们能够帮助用户更可预测地管理交易费。这些交易的 TransactionType 值为 `0x2`。"
    const type4Zh =
      "5. <strong>类型 4 交易</strong>是在 [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) 中引入的，作为以太坊[佩克特拉升级](/roadmap/pectra/)的一部分。这些交易旨在与账户抽象向前兼容。它们允许外部拥有账户 (EOA) 暂时表现得像智能合约账户，而不会损害其原始功能。它们包含一个 `authorization_list` 参数，该参数指定了 EOA 将其权限委托给的智能合约。交易完成后，EOA 的代码字段将具有被委托智能合约的地址。"
    const introZh = "根据 `TransactionType` 值，交易可以分类为："
    const zh = [fieldsZh, introZh, type1Zh, type2Zh, type4Zh].join("\n\n")
    const { kept } = liftUnchangedBlocks(
      `${fieldsEn}\n\n${enB}`,
      `${fieldsEn}\n\n${enA}`,
      zh
    )
    expect(kept).toEqual([fieldsZh, introZh, type1Zh, type2Zh])
  })

  test("a link-heavy short-prose paragraph still counts toward the length check", () => {
    const X =
      "Proof of stake changes how the network agrees on state and secures blocks across validators worldwide."
    const Y =
      "See [docs](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/attestations/) here."
    const Z =
      "Validators are chosen at random to propose blocks and the rest attest to them, which keeps the chain final and quick for everyone."
    const enA = [X, Y, Z, "Old tail paragraph that changes."].join("\n\n")
    const enB = [X, Y, Z, "New tail paragraph that changed."].join("\n\n")
    // X+Y merged and Z split: same shapes, but no block pairs with its English
    const es = [
      "La prueba de participación cambia cómo la red acuerda el estado y asegura bloques entre validadores de todo el mundo. Ver [documentos](https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/attestations/) aquí.",
      "Los validadores se eligen al azar para proponer bloques",
      "y el resto los certifica, lo que mantiene la cadena final y rápida para todos, siempre y en todo lugar.",
      "Párrafo final antiguo.",
    ].join("\n\n")
    expect(liftUnchangedBlocks(enB, enA, es).kept).toEqual([])
  })

  const BARE_URL =
    "https://ethereum.org/developers/docs/consensus-mechanisms/pos/attestations"

  test("a bare-URL paragraph pairs only with a prose-less locale block", () => {
    const P1 =
      "Ethereum uses proof-of-stake to secure the network and reach consensus among nodes."
    const P2 =
      "Validators propose and attest to blocks; rewards and penalties keep them honest over time and across epochs."
    const enA = [P1, BARE_URL, P2].join("\n\n")
    const enB = enA.replace("consensus among", "agreement among all honest")
    // URL joined onto P1, P2 split in two: same shapes, nothing pairs
    const de = [
      `Ethereum nutzt Proof-of-Stake, um das Netzwerk zu sichern und Konsens zwischen Knoten zu erreichen. ${BARE_URL}`,
      "Validatoren schlagen Blöcke vor und bestätigen sie.",
      "Belohnungen und Strafen halten sie im Laufe der Zeit und über Epochen hinweg ehrlich und zuverlässig.",
    ].join("\n\n")
    expect(liftUnchangedBlocks(enB, enA, de).kept).toEqual([])
  })

  for (const marker of ["-", "1."])
    test(`a bare-URL list item (${marker}) pairs only with a prose-less locale item`, () => {
      const items = (m: string, texts: string[]) =>
        texts.map((t, i) => `${m === "-" ? "-" : `${i + 1}.`} ${t}`).join("\n")
      // Short siblings: only the prose check stands between them and the URL item
      const a = items(marker, [BARE_URL, "Short one.", "Short two."])
      const b = items(marker, [BARE_URL, "Short one.", "Short two, changed."])
      const de = items(marker, [
        "Kurz eins, aber hier ausführlich erklärt mit vielen weiteren Worten.",
        "Kurz zwei a.",
        "Kurz zwei b.",
      ])
      expect(liftUnchangedBlocks(b, a, de).kept).toEqual([])
    })

  test("a paragraph whose numbers carry a Telugu case suffix is kept (PR #20183)", () => {
    const en =
      "That looked alarming, and it was. Then the share fell. New relays launched explicitly without filters, including Ultra Sound and Agnostic, and proposers were free to add them to their MEV-Boost setup. No one could force every proposer onto a filtering relay, so the share could not stay at its peak. By early 2023 it was below 50%, and through the rest of 2023 it ranged between 27% and 47%. OFAC removed Tornado Cash from the sanctions list in March 2025. The episode remains Ethereum's clearest censorship-resistance stress test."
    const te =
      "అది ఆందోళనకరంగా కనిపించింది, మరియు అది నిజమే. ఆ తర్వాత వాటా పడిపోయింది. అల్ట్రా సౌండ్ (Ultra Sound) మరియు అగ్నోస్టిక్ (Agnostic)తో సహా ఫిల్టర్‌లు లేకుండా కొత్త రిలేలు స్పష్టంగా ప్రారంభించబడ్డాయి మరియు ప్రతిపాదకులు వాటిని తమ MEV-Boost సెటప్‌కు జోడించడానికి స్వేచ్ఛను కలిగి ఉన్నారు. ప్రతి ప్రతిపాదకుడిని ఫిల్టరింగ్ రిలేపైకి ఎవరూ బలవంతం చేయలేరు, కాబట్టి వాటా దాని గరిష్ట స్థాయిలో ఉండలేకపోయింది. 2023 ప్రారంభం నాటికి ఇది 50% కంటే తక్కువగా ఉంది మరియు 2023 మిగిలిన కాలంలో ఇది 27% మరియు 47% మధ్య ఉంది. మార్చి 2025లో OFAC ఆంక్షల జాబితా నుండి Tornado Cashను తొలగించింది. ఈ ఎపిసోడ్ ఎథీరియం యొక్క స్పష్టమైన సెన్సార్‌షిప్-నిరోధక ఒత్తిడి పరీక్షగా మిగిలిపోయింది."
    const { kept } = liftUnchangedBlocks(
      `New intro.\n\n${en}`,
      `Old intro.\n\n${en}`,
      `పాత పరిచయం.\n\n${te}`
    )
    expect(kept).toEqual([te])
  })
})

// ---------------------------------------------------------------------------
// A unit whose English changed only in a URL (PRs #20183, #20194:
// pq.ethereum.org/roadmap/ -> /plan/ reworded whole paragraphs)
// ---------------------------------------------------------------------------

test.describe("a unit whose English changed only in URLs", () => {
  const OLD = "https://pq.ethereum.org/roadmap/"
  const NEW = "https://pq.ethereum.org/plan/"
  const STEPS_EN = `As of December 2026, [Ethereum's post-quantum roadmap](${OLD}) sets out these steps:`
  const STEPS_TE = `డిసెంబర్ 2026 నాటికి, [ఎథీరియం యొక్క పోస్ట్-క్వాంటం రోడ్‌మ్యాప్](${OLD}) ఈ దశలను నిర్దేశిస్తుంది:`

  test("substituteUrls swaps the URL in the locale text", () => {
    expect(substituteUrls(STEPS_EN, STEPS_EN.replace(OLD, NEW), STEPS_TE)).toBe(
      STEPS_TE.replace(OLD, NEW)
    )
  })

  test("a paragraph in a changed section is kept with the new URL (te)", () => {
    const later = (s: string) =>
      `The changes will arrive step by step, through several network upgrades. ${s}`
    const enA = `${later("Planned upgrades can still change.")}\n\n${STEPS_EN}`
    const enB = `${later("Planned upgrades can still change before they go live.")}\n\n${STEPS_EN.replace(OLD, NEW)}`
    const te = `మార్పులు అనేక నెట్‌వర్క్ అప్‌గ్రేడ్‌ల ద్వారా దశలవారీగా వస్తాయి. ప్రణాళికాబద్ధమైన అప్‌గ్రేడ్‌లు ఇంకా మారవచ్చు.\n\n${STEPS_TE}`
    const { kept, prose } = liftUnchangedBlocks(enB, enA, te)
    expect(kept).toEqual([STEPS_TE.replace(OLD, NEW)])
    expect(prose).not.toContain(OLD)
  })

  test("a list, or a list item of a changed list, is kept with the new URL (ja)", () => {
    const intro = (s: string) =>
      `The research below covers ${s}, and where the plan for Ethereum goes next.`
    const list = [
      "7. [PQAI #2: Cryptographic War Mode](https://blog.ethereum.org/2026/12/08/pqai-2) - _Ethereum Foundation_",
      `8. [Ethereum's post-quantum roadmap](${OLD}) - _Ethereum Foundation_`,
      "9. [Initial thoughts on pqai27](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_",
    ].join("\n")
    const ja = [
      "以下の研究では、量子コンピューターとAIがもたらすリスク、そしてイーサリアムの計画が次にどこへ向かうのかを取り上げます。",
      [
        "7. [PQAI #2: 暗号技術の戦争モード](https://blog.ethereum.org/2026/12/08/pqai-2) - _イーサリアム財団_",
        `8. [イーサリアムのポスト量子ロードマップ](${OLD}) - _イーサリアム財団_`,
        "9. [pqai27に関する初期の考察](https://hackmd.io/@mikeneuder/thoughts-on-pqai27) - _Mike Neuder_",
      ].join("\n"),
    ].join("\n\n")
    const enA = `${intro("the risks quantum computers and AI pose")}\n\n${list}`
    const enB = `${intro("the risks that quantum computers and AI pose")}\n\n${list.replace(OLD, NEW)}`
    expect(liftUnchangedBlocks(enB, enA, ja).kept).toEqual([
      ja.split("\n\n")[1].replace(OLD, NEW),
    ])
    const itemB = enB.replace("Initial thoughts", "First thoughts")
    expect(liftUnchangedBlocks(itemB, enA, ja).kept).toEqual([
      "7. [PQAI #2: 暗号技術の戦争モード](https://blog.ethereum.org/2026/12/08/pqai-2) - _イーサリアム財団_",
      `8. [イーサリアムのポスト量子ロードマップ](${NEW}) - _イーサリアム財団_`,
    ])
  })

  test("a JSON value is carried without the model", () => {
    const value = (url: string) =>
      `Read [Ethereum's post-quantum roadmap](${url}) for the timeline.`
    const enA = json({ k: value(OLD) })
    const enB = json({ k: value(NEW) })
    const de = json({
      k: `Lies [Ethereums Post-Quanten-Fahrplan](${OLD}) für den Zeitplan.`,
    })
    expect(getLlmSectionIds(enA, enB, "json", de)).toEqual([])
    expect(JSON.parse(pipeline(enA, enB, de, "json", fail)).k).toBe(
      `Lies [Ethereums Post-Quanten-Fahrplan](${NEW}) für den Zeitplan.`
    )
  })

  test("a JSON value the locale left in English goes to the model", () => {
    const value = (url: string) =>
      `Read [Ethereum's post-quantum roadmap](${url}) for the timeline.`
    const [enA, enB] = [OLD, NEW].map((u) => json({ k: value(u) }))
    expect(getLlmSectionIds(enA, enB, "json", enA)).toEqual(["k"])
  })

  test("a bare URL in a JSON value is swapped too", () => {
    const enA = json({ k: `See ${OLD}.` })
    const enB = json({ k: `See ${NEW}.` })
    const fr = json({ k: `Voir ${OLD}.` })
    expect(JSON.parse(pipeline(enA, enB, fr, "json", fail)).k).toBe(
      `Voir ${NEW}.`
    )
  })

  test("text changed alongside the URL goes to the model", () => {
    const enA = STEPS_EN
    const enB = STEPS_EN.replace(OLD, NEW).replace("these steps", "the steps")
    expect(substituteUrls(enA, enB, STEPS_TE)).toBeNull()
  })

  test("an old URL the locale has twice, or not at all, goes to the model", () => {
    const enB = STEPS_EN.replace(OLD, NEW)
    expect(
      substituteUrls(STEPS_EN, enB, `${STEPS_TE} ([${OLD}](${OLD}))`)
    ).toBeNull()
    expect(substituteUrls(STEPS_EN, enB, STEPS_TE.replace(OLD, NEW))).toBeNull()
  })

  test("an old URL English has twice goes to the model", () => {
    const enA = `[a](${OLD}) and [b](${OLD})`
    const enB = `[a](${NEW}) and [b](${OLD})`
    expect(substituteUrls(enA, enB, `[x](${OLD}) und [y](${OLD})`)).toBeNull()
    const de = json({ k: `[x](${OLD}) und [y](${OLD})` })
    expect(
      getLlmSectionIds(json({ k: enA }), json({ k: enB }), "json", de)
    ).toEqual(["k"])
  })
})
