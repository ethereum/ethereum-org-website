/**
 * Defects from PR #20091 (run 47443355100): a contiguous block of new
 * glossary-tooltip values shipped identical to English in ta/ur/zh-tw
 * (known-patterns #140), and `(PoS)`/`(L2)` parentheticals added where English
 * spells the term out (#142, same family as #112).
 */

import * as fs from "fs"
import * as os from "os"
import * as path from "path"

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import {
  _testOnly,
  stripRunAbbreviations,
} from "@/scripts/intl-pipeline/intl-sanitizer"
import {
  englishValuesFailure,
  GateError,
  type GateResult,
  gateWithRerequest,
  keptEnglishInGlossary,
  keptEnglishInLocale,
  mayBeTranslated,
  runGates,
  shouldBeTranslated,
  untranslatedJsonKeys,
} from "@/scripts/intl-pipeline/lib/gates"
import {
  buildTranslationPrompt,
  KEEP_NAMES_RULE,
} from "@/scripts/intl-pipeline/lib/llm/prompt-builder"

const { stripAddedAbbreviations, stripAddedAbbreviationsMd } = _testOnly

const en = (file: string) =>
  JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "src/intl/en", file), "utf8")
  ) as Record<string, string>

test.describe("shouldBeTranslated", () => {
  const tooltip = en("glossary-tooltip.json")
  const common = en("common.json")

  test("prose and multi-word terms need translating", () => {
    for (const value of [
      tooltip["block-explorer-term"],
      tooltip["liquid-staking-tokens-term"],
      tooltip["message-call-term"],
      tooltip["abi-definition"],
      common["how-to-use-a-bridge"],
    ])
      expect(shouldBeTranslated(value), value).toBe(true)
  })

  test("names, tickers, units and identifiers may stay English", () => {
    for (const value of [
      tooltip["asic-term"],
      tooltip["dag-term"],
      tooltip["geth-term"],
      tooltip["gwei-term"],
      tooltip["erc-20-term"],
      tooltip["solidity-term"],
      common["ethereum"],
      "ETH",
      "Gwei",
      "{amount} ETH",
      "`blockHash`",
      "https://ethereum.org/developers/",
      "ethereum.org",
      "<strong>{count}</strong>",
      "{count, plural, one {# ETH} other {# ETH}}",
    ])
      expect(shouldBeTranslated(value), value).toBe(false)
  })

  test("ICU syntax words and tag names are not prose", () => {
    expect(shouldBeTranslated("{count, plural, other {#}}")).toBe(false)
    expect(shouldBeTranslated("<strong>{name}</strong>")).toBe(false)
    expect(shouldBeTranslated("{count, plural, other {# blocks}}")).toBe(true)
  })

  test("the re-request also asks for capitalized one-word terms", () => {
    expect(shouldBeTranslated(tooltip["liquidity-term"])).toBe(false)
    expect(mayBeTranslated(tooltip["liquidity-term"])).toBe(true)
    expect(mayBeTranslated(tooltip["asic-term"])).toBe(false)
    expect(mayBeTranslated("ETH")).toBe(false)
  })
})

test.describe("untranslatedJsonKeys", () => {
  const english = JSON.stringify({
    a: "Block explorer",
    b: "Gas limit",
    c: "ETH",
    d: "Hard fork",
  })

  test("without a baseline every value is new", () => {
    const output = JSON.stringify({
      a: "Block explorer",
      b: "Gaslimit",
      c: "ETH",
      d: "Hard fork",
    })
    expect(untranslatedJsonKeys({ english, output })).toEqual({
      keys: ["a", "d"],
      candidates: 3,
    })
  })

  test("a value English did not change is not this run's output", () => {
    const baseline = JSON.stringify({ a: "Block explorer", b: "x", c: "ETH" })
    const baselineEnglish = JSON.stringify({
      a: "Block explorer",
      b: "Gas cap",
      c: "ETH",
    })
    const output = JSON.stringify({
      a: "Block explorer",
      b: "Gas limit",
      c: "ETH",
      d: "Hard fork",
    })
    expect(
      untranslatedJsonKeys({ english, output, baseline, baselineEnglish }).keys
    ).toEqual(["b", "d"])
  })
})

test.describe("englishValuesFailure", () => {
  const values = (n: number, prefix: string) =>
    Object.fromEntries(
      Array.from({ length: n }, (_, i) => [
        `k${prefix}${i}`,
        `${prefix} term ${i}`,
      ])
    )

  test("fails a file when new values stayed English above the share", () => {
    const english = JSON.stringify({
      ...values(10, "block"),
      ...values(30, "slot"),
    })
    const output = JSON.stringify({
      ...values(10, "block"),
      ...Object.fromEntries(
        Object.keys(values(30, "slot")).map((k) => [k, "übersetzt"])
      ),
    })
    expect(englishValuesFailure({ english, output })).toMatch(
      /^structure json-english: 10 of 40 new values equal the English/
    )
  })

  test("a few legitimately English values pass", () => {
    const english = JSON.stringify({
      ...values(2, "block"),
      ...values(10, "slot"),
    })
    const output = JSON.stringify({
      ...values(2, "block"),
      ...Object.fromEntries(
        Object.keys(values(10, "slot")).map((k) => [k, "übersetzt"])
      ),
    })
    expect(englishValuesFailure({ english, output })).toBeNull()
  })

  test("current locale files of the real English pass", () => {
    const failing: string[] = []
    for (const locale of ["de", "ja", "ta", "ur", "zh-tw"]) {
      for (const file of ["glossary-tooltip.json", "common.json"]) {
        const read = (l: string) =>
          fs.readFileSync(path.join(process.cwd(), "src/intl", l, file), "utf8")
        const r = englishValuesFailure({
          english: read("en"),
          output: read(locale),
        })
        if (r) failing.push(`${locale}/${file}: ${r}`)
      }
    }
    expect(failing).toEqual([])
  })
})

test.describe("gateWithRerequest and English values", () => {
  const english = JSON.stringify({
    "a-term": "Block explorer",
    "a-definition": "A tool that shows blocks.",
    "b-term": "Gas limit",
    "b-definition": "The most gas a transaction may use.",
    "c-term": "Liquidity",
    "d-term": "ETH",
  })
  const lostBatch = JSON.stringify({
    "a-term": "Block explorer",
    "a-definition": "Ein Werkzeug, das Blöcke zeigt.",
    "b-term": "Gas limit",
    "b-definition": "Das meiste Gas, das eine Transaktion nutzen darf.",
    "c-term": "Liquidity",
    "d-term": "ETH",
  })
  const ok = async (): Promise<GateResult> => ({ ok: true, failures: [] })
  const base = {
    destPath: "src/intl/de/glossary-tooltip.json",
    fileType: "json" as const,
    english,
    content: lostBatch,
    sanitize: async (t: string) => t,
    gate: ok,
  }

  test("re-requests the values left in English, not names", async () => {
    const asked: string[][] = []
    const out = await gateWithRerequest({
      ...base,
      translate: async (json) => {
        asked.push(Object.keys(JSON.parse(json)))
        return {
          content: JSON.stringify({
            "a-term": "Block-Explorer",
            "b-term": "Gaslimit",
            "c-term": "Liquidität",
          }),
          tokens: { input: 3, output: 2 },
        }
      },
    })
    // Two of four left English is no lost batch: `Liquidity` may be a name
    expect(asked).toEqual([["a-term", "b-term"]])
    expect(JSON.parse(out.content)["b-term"]).toBe("Gaslimit")
    expect(JSON.parse(out.content)["c-term"]).toBe("Liquidity")
    expect(JSON.parse(out.content)["d-term"]).toBe("ETH")
    expect(out.tokens).toEqual({ input: 3, output: 2 })
  })

  const withForks = (json: string) =>
    JSON.stringify({
      ...JSON.parse(json),
      "e-term": "Hard fork",
      "f-term": "Soft fork",
    })

  test("a lost batch also re-requests capitalized one-word values", async () => {
    const asked: string[][] = []
    await gateWithRerequest({
      ...base,
      english: withForks(english),
      content: withForks(lostBatch),
      translate: async (json) => {
        asked.push(Object.keys(JSON.parse(json)))
        return {
          content: JSON.stringify({
            "a-term": "Block-Explorer",
            "b-term": "Gaslimit",
            "c-term": "Liquidität",
            "e-term": "Hard Fork (de)",
            "f-term": "Soft Fork (de)",
          }),
          tokens: { input: 0, output: 0 },
        }
      },
    })
    expect(asked).toEqual([["a-term", "b-term", "c-term", "e-term", "f-term"]])
  })

  test("values still English after the re-request fail the gate", async () => {
    const err = await gateWithRerequest({
      ...base,
      english: withForks(english),
      content: withForks(lostBatch),
      translate: async (json) => ({
        content: json,
        tokens: { input: 1, output: 1 },
      }),
    }).catch((e) => e)
    expect(err).toBeInstanceOf(GateError)
    expect(err.message).toMatch(/json-english: 4 of 6 new values/)
  })

  test("a failed re-request of English values keeps the gate's verdict", async () => {
    const logged: string[] = []
    const err = await gateWithRerequest({
      ...base,
      english: withForks(english),
      content: withForks(lostBatch),
      translate: async () => {
        throw new Error("Output validation failed after 3 attempts")
      },
      onRerequestError: (m) => logged.push(m),
    }).catch((e) => e)
    expect(logged).toEqual(["Output validation failed after 3 attempts"])
    expect(err).toBeInstanceOf(GateError)
    expect(err.message).toMatch(/json-english: 4 of 6/)
    expect(err.message).not.toMatch(/validation/)
  })

  test("two values left English pass after a failed re-request", async () => {
    const logged: string[] = []
    const out = await gateWithRerequest({
      ...base,
      translate: async () => {
        throw new Error("Output validation failed after 3 attempts")
      },
      onRerequestError: (m) => logged.push(m),
    })
    expect(logged).toHaveLength(1)
    expect(out.content).toBe(lostBatch)
  })

  test("only new or changed values are re-requested", async () => {
    const asked: string[][] = []
    await gateWithRerequest({
      ...base,
      english: withForks(english),
      content: withForks(lostBatch),
      baseline: lostBatch,
      baselineEnglish: english,
      translate: async (json) => {
        asked.push(Object.keys(JSON.parse(json)))
        return {
          content: JSON.stringify({
            "e-term": "Hardfork",
            "f-term": "Softfork",
          }),
          tokens: { input: 0, output: 0 },
        }
      },
    })
    expect(asked).toEqual([["e-term", "f-term"]])
  })
})

test.describe("stripAddedAbbreviations", () => {
  test("drops an abbreviation English has neither in parentheses nor bare", () => {
    expect(
      stripAddedAbbreviations(
        "Ethereum nutzt Proof-of-Stake (PoS), um Blöcke zu finalisieren.",
        "Ethereum uses proof-of-stake to finalize blocks."
      )
    ).toEqual({
      content: "Ethereum nutzt Proof-of-Stake, um Blöcke zu finalisieren.",
      fixCount: 1,
    })
    expect(
      stripAddedAbbreviations(
        "Couche 2 (L2) et couche 1 (L1)",
        "Layer 2 and layer 1"
      ).content
    ).toBe("Couche 2 et couche 1")
  })

  test("keeps it where English has the parenthetical", () => {
    const tr = "Preuve d'enjeu (PoS)"
    expect(stripAddedAbbreviations(tr, "Proof-of-stake (PoS)").content).toBe(tr)
  })

  test("keeps a long form added before a bare English abbreviation", () => {
    const tr = "Rollups bauen auf Ebene 1 (L1) auf."
    expect(stripAddedAbbreviations(tr, "Rollups build on L1.").content).toBe(tr)
  })

  test("a plural or case variant in English counts as the token", () => {
    const tr = "Jetons non fongibles (NFT)"
    expect(stripAddedAbbreviations(tr, "Mint NFTs").content).toBe(tr)
    const web3 = "Ethereum-Login (Web3)"
    expect(stripAddedAbbreviations(web3, "Ethereum login (web3)").content).toBe(
      web3
    )
  })

  test("keeps an abbreviation the locale goes on to use bare", () => {
    const tr = "La propriété intellectuelle (PI). Cette PI est valorisée."
    expect(
      stripAddedAbbreviations(tr, "Intellectual property. This IP is valued.")
        .content
    ).toBe(tr)
  })

  test("keeps a localized form of an English parenthetical", () => {
    const tr = "Pulau Wake (AS)"
    expect(stripAddedAbbreviations(tr, "Wake Island (USA)").content).toBe(tr)
  })

  test("only strips a parenthetical that is exactly an abbreviation", () => {
    for (const tr of [
      "Proof-of-Stake (PoS-Konsens)",
      "Proof-of-Stake (siehe PoS)",
      "Wei (wei)",
      "Version (2024)",
      "Schicht (Layer)",
    ])
      expect(stripAddedAbbreviations(tr, "Proof-of-stake").content).toBe(tr)
  })

  test("never touches code, URLs or link targets", () => {
    for (const tr of [
      "Rufe `stake(PoS)` auf",
      "Rufe `f (PoS)` auf",
      "Siehe [Staking](/staking/(PoS)/)",
      "Siehe https://en.wikipedia.org/wiki/Proof_(PoS)",
      '<a href="/x (PoS)">Staking</a>',
      "Ein [(PoS)](/staking/) Link",
      "```\nproof of stake (PoS)\n```",
    ])
      expect(stripAddedAbbreviations(tr, "proof of stake").content).toBe(tr)
  })

  test("strips inside link text but not the link", () => {
    expect(
      stripAddedAbbreviations(
        "Lies über [Proof-of-Stake (PoS)](/developers/docs/pos/).",
        "Read about [proof-of-stake](/developers/docs/pos/)."
      ).content
    ).toBe("Lies über [Proof-of-Stake](/developers/docs/pos/).")
  })

  test("CJK: full-width parens and no leftover space", () => {
    const english = "Runs proof-of-stake consensus in layer 2."
    expect(
      stripAddedAbbreviations(
        "プルーフ・オブ・ステーク（PoS）において",
        english
      ).content
    ).toBe("プルーフ・オブ・ステークにおいて")
    expect(
      stripAddedAbbreviations(
        "プルーフ・オブ・ステーク (PoS) において",
        english
      ).content
    ).toBe("プルーフ・オブ・ステークにおいて")
    expect(
      stripAddedAbbreviations("权益证明 (PoS) 共识", english).content
    ).toBe("权益证明共识")
    expect(
      stripAddedAbbreviations("レイヤー2 (L2) にブリッジ", english).content
    ).toBe("レイヤー2 にブリッジ")
    expect(
      stripAddedAbbreviations("レイヤー2 (L2) とEthereum", english).content
    ).toBe("レイヤー2 とEthereum")
    expect(
      stripAddedAbbreviations("de laag 2 (L2) en Ethereum", english).content
    ).toBe("de laag 2 en Ethereum")
    expect(
      stripAddedAbbreviations(
        "통합 개발 환경 (IDE)에 대해",
        "About integrated development environments"
      ).content
    ).toBe("통합 개발 환경에 대해")
  })

  test("no space is left before punctuation", () => {
    expect(
      stripAddedAbbreviations("Prova de participação (PoS).", "Proof of stake.")
        .content
    ).toBe("Prova de participação.")
    expect(
      stripAddedAbbreviations("إثبات الحصة (PoS)، ثم", "proof of stake, then")
        .content
    ).toBe("إثبات الحصة، ثم")
  })

  test("bidi isolates around the token are part of the parenthetical", () => {
    expect(
      stripAddedAbbreviations(
        "إثبات الحصة (\u2066PoS\u2069) في إيثيريوم",
        "proof-of-stake in Ethereum"
      ).content
    ).toBe("إثبات الحصة في إيثيريوم")
  })

  test("leaves the reverse case alone: a long form added before bare English API", () => {
    const tr = "واجهة برمجة التطبيقات (API)"
    expect(stripAddedAbbreviations(tr, "API").content).toBe(tr)
  })
})

test.describe("abbreviation strip scoped to this run", () => {
  const english = JSON.stringify({
    a: "Proof-of-stake secures Ethereum.",
    b: "Validators stake ETH.",
    c: "Proof-of-stake (PoS)",
  })
  const baselineEnglish = JSON.stringify({
    a: "Proof-of-stake secures Ethereum.",
    b: "Validators lock ETH.",
  })
  const baseline = JSON.stringify({
    a: "Proof-of-Stake (PoS) sichert Ethereum.",
    b: "Validatoren sperren ETH.",
  })
  const output = JSON.stringify({
    a: "Proof-of-Stake (PoS) sichert Ethereum.",
    b: "Validatoren (PoS) staken ETH.",
    c: "Proof-of-Stake (PoS)",
  })

  test("JSON: a committed (PoS) in a key English did not change survives", () => {
    const r = stripRunAbbreviations({
      fileType: "json",
      output,
      english,
      baseline,
      baselineEnglish,
    })
    expect(JSON.parse(r.content)).toEqual({
      a: "Proof-of-Stake (PoS) sichert Ethereum.",
      b: "Validatoren staken ETH.",
      c: "Proof-of-Stake (PoS)",
    })
    expect(r.fixCount).toBe(1)
  })

  test("JSON: a full translation (no baseline) strips every key", () => {
    const r = stripRunAbbreviations({ fileType: "json", output, english })
    expect(JSON.parse(r.content).a).toBe("Proof-of-Stake sichert Ethereum.")
    expect(r.fixCount).toBe(2)
  })

  const englishMd = [
    "## Staking {#staking}",
    "",
    "Proof-of-stake secures Ethereum.",
    "",
    "## Mining {#mining}",
    "",
    "Proof-of-work was retired.",
    "",
    "## Code {#code}",
    "",
    "```",
    "proof (PoW)",
    "```",
  ].join("\n")
  const baselineMd = [
    "## Staking {#staking}",
    "",
    "Proof-of-Stake (PoS) sichert Ethereum.",
    "",
    "## Mining {#mining}",
    "",
    "Proof-of-Work wurde eingestellt.",
    "",
    "## Code {#code}",
    "",
    "```",
    "proof (PoW)",
    "```",
  ].join("\n")
  const outputMd = baselineMd.replace(
    "Proof-of-Work wurde eingestellt.",
    "Proof-of-Work (PoW) wurde abgeschafft."
  )

  test("markdown: an untouched section keeps its committed (PoS)", () => {
    const r = stripRunAbbreviations({
      fileType: "markdown",
      output: outputMd,
      english: englishMd,
      baseline: baselineMd,
    })
    expect(r.content).toBe(
      outputMd.replace("Proof-of-Work (PoW) wurde", "Proof-of-Work wurde")
    )
    expect(r.fixCount).toBe(1)
  })

  test("markdown: a full translation strips every section, never a fence", () => {
    const r = stripRunAbbreviations({
      fileType: "markdown",
      output: outputMd,
      english: englishMd,
    })
    expect(r.content).toContain("Proof-of-Stake sichert Ethereum.")
    expect(r.content).toContain("Proof-of-Work wurde abgeschafft.")
    expect(r.content).toContain("```\nproof (PoW)\n```")
    expect(r.fixCount).toBe(2)
  })

  test("markdown: a changed line inside a fence is code, not prose", () => {
    const r = stripRunAbbreviations({
      fileType: "markdown",
      output: outputMd.replace("proof (PoW)", "stake (PoS)"),
      english: englishMd.replace("proof (PoW)", "stake (PoS)"),
      baseline: baselineMd,
    })
    expect(r.content).toContain("```\nstake (PoS)\n```")
  })

  test("markdown sections are judged against the English section with the same id", () => {
    const tr = englishMd
      .replace("Proof-of-stake secures", "Proof-of-Stake (PoS) sichert")
      .replace("Proof-of-work was", "Proof-of-Work (PoW) wurde")
    const en = englishMd.replace(
      "Proof-of-stake secures",
      "Proof-of-stake (PoS) secures"
    )
    const out = stripAddedAbbreviationsMd(tr, en)
    expect(out.content).toContain("Proof-of-Stake (PoS) sichert")
    expect(out.content).toContain("Proof-of-Work wurde")
    expect(out.fixCount).toBe(1)
  })
})

test.describe("re-request safety and strip edge cases", () => {
  const realGate = (english: string) => (output: string) =>
    runGates({
      destPath: "src/intl/fr/x.json",
      fileType: "json",
      english,
      output,
      mode: "full",
    })

  test("an English-only re-request that breaks a value is undone", async () => {
    const english = JSON.stringify(
      {
        a: "Send your tokens",
        b: "{value} tokens left",
        c: "Learn about staking",
      },
      null,
      2
    )
    const output = JSON.stringify(
      { a: "Envoyez vos jetons", b: "{value} tokens left", c: "Le staking" },
      null,
      2
    )
    const requested: string[] = []
    const out = await gateWithRerequest({
      destPath: "src/intl/fr/x.json",
      fileType: "json",
      english,
      content: output,
      sanitize: async (t) => t,
      gate: realGate(english),
      onRerequest: (keys) => requested.push(...keys),
      translate: async () => ({
        content: JSON.stringify({ b: "{valeur} jetons restants" }),
        tokens: { input: 1, output: 1 },
      }),
    })
    expect(requested).toEqual(["b"])
    expect(JSON.parse(out.content).b).toBe("{value} tokens left")
  })

  test("with a gate failure too, only the English value goes back", async () => {
    const english = JSON.stringify(
      {
        a: "{amount} ETH sent",
        b: "{value} tokens left",
        c: "Learn about staking",
      },
      null,
      2
    )
    const output = JSON.stringify(
      { a: "{} ETH envoyés", b: "{value} tokens left", c: "Le staking" },
      null,
      2
    )
    const requested: string[] = []
    const out = await gateWithRerequest({
      destPath: "src/intl/fr/x.json",
      fileType: "json",
      english,
      content: output,
      sanitize: async (t) => t,
      gate: realGate(english),
      onRerequest: (keys) => requested.push(...keys),
      translate: async () => ({
        content: JSON.stringify({
          a: "{amount} ETH envoyés",
          b: "{valeur} jetons restants",
        }),
        tokens: { input: 1, output: 1 },
      }),
    })
    expect(requested).toEqual(["a", "b"])
    expect(JSON.parse(out.content)).toEqual({
      a: "{amount} ETH envoyés",
      b: "{value} tokens left",
      c: "Le staking",
    })
  })

  test("the re-request prompt keeps names, brands and units as in English", () => {
    const prompt = buildTranslationPrompt({
      filePath: "src/intl/en/x.json",
      fileContent: '{"a": "Signal"}',
      fileType: "json",
      targetLanguage: "zh",
      languageName: "Chinese",
      glossaryTerms: new Map(),
      extraRule: KEEP_NAMES_RULE,
    })
    expect(prompt).toContain(`- ${KEEP_NAMES_RULE}`)
    expect(KEEP_NAMES_RULE).toMatch(/brands/)
  })

  test("a link target copied from English is no new text", () => {
    const baseline =
      "## Prueba {#consensus}\n\nLa prueba de participación (PoS) es genial. Ver [docs](/old/).\n"
    const output = baseline.replace("/old/", "/new/")
    const r = stripRunAbbreviations({
      fileType: "markdown",
      output,
      english:
        "## Proof {#consensus}\n\nProof-of-stake is great. See [docs](/new/).\n",
      baseline,
      baselineEnglish:
        "## Proof {#consensus}\n\nProof-of-stake is great. See [docs](/old/).\n",
    })
    expect(r.content).toBe(output)
  })

  test("emphasis around the parenthetical is left alone", () => {
    for (const tr of ["le jeton **(WETH)**", "la preuve *(PoS)*", "x _(PoS)_"])
      expect(stripAddedAbbreviations(tr, "the token").content).toBe(tr)
  })

  test("isolates that wrapped only the parenthetical go with it", () => {
    expect(
      stripAddedAbbreviations(
        "ثبوت الحصة \u2067(PoS)\u2069 هو",
        "proof-of-stake is"
      ).content
    ).toBe("ثبوت الحصة هو")
    expect(
      stripAddedAbbreviations(
        "\u2066Rollup\u2069 (L2) \u2066ETH\u2069",
        "rollup ETH"
      ).content
    ).toBe("\u2066Rollup\u2069 \u2066ETH\u2069")
  })

  test("a space next to Latin or digits stays when CJK is on one side only", () => {
    expect(
      stripAddedAbbreviations(
        "以太坊 2.0 (ETH2) 的升级",
        "the Ethereum 2.0 upgrade"
      ).content
    ).toBe("以太坊 2.0 的升级")
  })

  test("emphasis closed before the parenthetical does not protect it", () => {
    expect(
      stripAddedAbbreviations(
        "la **preuve d'enjeu** (PoS) suite",
        "proof-of-stake next"
      ).content
    ).toBe("la **preuve d'enjeu** suite")
  })

  test("(EN) marking an English-only link is kept", () => {
    for (const tr of [
      "voir [l'article](https://example.org/) (EN)",
      "記事（EN）を参照",
    ])
      expect(stripAddedAbbreviations(tr, "see the article").content).toBe(tr)
  })

  test("an English heading id is not the bare token", () => {
    expect(
      stripAddedAbbreviations(
        "Prueba de participación (PoS)",
        "## Proof of stake {#PoS}\n\nProof of stake"
      ).content
    ).toBe("Prueba de participación")
  })
})

test.describe("json-english on unit values and locale precedent", () => {
  const read = (locale: string) =>
    fs.readFileSync(
      path.join(process.cwd(), "src/intl", locale, "page-courses.json"),
      "utf8"
    )
  const without = (json: string, re: RegExp) =>
    JSON.stringify(
      Object.fromEntries(
        Object.entries(JSON.parse(json)).filter(([k]) => !re.test(k))
      )
    )

  test("numbers and units are not words to translate", () => {
    for (const value of ["2 gwei", "100,000 gwei", "1 ether", "32 ETH"])
      expect(shouldBeTranslated(value), value).toBe(false)
  })

  test("te gas-exam-fee/burn as a new batch passes", () => {
    const english = read("en")
    const output = read("te")
    const batch = /^gas-exam-(fee|burn)-/
    expect(
      englishValuesFailure({
        english,
        output,
        baseline: without(output, batch),
        baselineEnglish: without(english, batch),
      })
    ).toBeNull()
  })

  test("English the locale already keeps elsewhere does not count", () => {
    const values = {
      x: "Open source",
      y: "Know your customer",
      z: "Bug bounty program",
    }
    const english = JSON.stringify({
      ...values,
      a: "Open source",
      b: "Know your customer",
      c: "Bug bounty program",
    })
    const baseline = JSON.stringify(values)
    expect(
      englishValuesFailure({
        english,
        output: english,
        baseline,
        baselineEnglish: baseline,
      })
    ).toBeNull()
    expect(
      englishValuesFailure({
        english,
        output: english,
        baseline: "{}",
        baselineEnglish: "{}",
      })
    ).toMatch(/json-english/)
  })
})

test.describe("English the locale rightly keeps", () => {
  const terms = [
    "Proof of stake",
    "Gas limit",
    "Block reward",
    "Light client",
    "Validator lifecycle",
    "Seed phrase",
    "Transaction fees",
    "Fork choice",
    "Genesis block",
    "Hash rate",
    "Data availability",
    "State channels",
    "Token factory",
    "Wrapped token",
    "Zero address",
    "Trust assumptions",
    "Sync committee",
  ]
  const loanwords = ["Hard fork", "Soft fork", "Smart contract"]
  const english = JSON.stringify(
    Object.fromEntries([...terms, ...loanwords].map((t, i) => [`k${i}`, t]))
  )
  const output = JSON.stringify(
    Object.fromEntries(
      [...terms.map((t) => `${t} (it)`), ...loanwords].map((t, i) => [
        `k${i}`,
        t,
      ])
    )
  )

  test("loanwords the locale keeps elsewhere do not fail a small batch", () => {
    expect(englishValuesFailure({ english, output })).toMatch(
      /json-english: 3 of 20/
    )
    const kept = new Set(loanwords.map((t) => t.toLowerCase()))
    expect(englishValuesFailure({ english, output, kept })).toBeNull()
  })

  test("the locale's committed JSON and the glossary supply them", () => {
    const it = keptEnglishInLocale(process.cwd(), "it")
    for (const t of loanwords) expect(it.has(t.toLowerCase()), t).toBe(true)
    expect(
      keptEnglishInGlossary(
        new Map([
          ["hard fork", "Hard fork"],
          ["wallet", "portafoglio"],
        ])
      )
    ).toEqual(new Set(["hard fork"]))
  })

  test("the file being translated does not excuse its own English", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "kept-"))
    for (const [dir, file, value] of [
      ["en", "a.json", "Hard fork"],
      ["xx", "a.json", "Hard fork"],
      ["en", "b.json", "Lost batch term"],
      ["xx", "b.json", "Lost batch term"],
    ]) {
      fs.mkdirSync(path.join(root, "src/intl", dir), { recursive: true })
      fs.writeFileSync(
        path.join(root, "src/intl", dir, file),
        JSON.stringify({ k: value })
      )
    }
    const kept = keptEnglishInLocale(root, "xx", "b.json")
    expect(kept.has("hard fork")).toBe(true)
    expect(kept.has("lost batch term")).toBe(false)
    expect(keptEnglishInLocale(root, "xx").has("lost batch term")).toBe(true)
  })

  test("kept loanwords and file precedent are not re-requested", async () => {
    const asked: string[][] = []
    const english2 = JSON.stringify({
      a: "Hard fork",
      b: "Learn about staking",
      c: "there aeroplane curve vent formation doge",
      d: "there aeroplane curve vent formation doge",
    })
    const baselineEnglish = JSON.stringify({
      c: "there aeroplane curve vent formation doge",
    })
    const baseline = baselineEnglish
    await gateWithRerequest({
      destPath: "src/intl/it/x.json",
      fileType: "json",
      english: english2,
      content: english2,
      baseline,
      baselineEnglish,
      keptEnglish: async () => new Set(["hard fork"]),
      sanitize: async (t) => t,
      gate: async () => ({ ok: true, failures: [] }),
      translate: async (json) => {
        asked.push(Object.keys(JSON.parse(json)))
        return {
          content: JSON.stringify({ b: "Scopri lo staking" }),
          tokens: { input: 0, output: 0 },
        }
      },
    })
    expect(asked).toEqual([["b"]])
  })
})

test.describe("a re-request that cannot finish", () => {
  const english = JSON.stringify(
    {
      a: "Read the guide now",
      b: "Learn about staking",
      c: "Open your wallet today",
    },
    null,
    2
  )
  const content = english

  test("a re-gate that throws keeps the pre-retry bytes", async () => {
    let calls = 0
    const err = await gateWithRerequest({
      destPath: "x.json",
      fileType: "json",
      english,
      content,
      sanitize: async (t) => t,
      gate: async () => {
        if (calls++ === 1) throw new Error("gate crashed")
        return { ok: true, failures: [] }
      },
      translate: async () => ({
        content: JSON.stringify({ a: "Lee", b: "Aprende", c: "Abre" }),
        tokens: { input: 1, output: 1 },
      }),
    }).catch((e) => e)
    // The pre-retry bytes, never the ungated merge
    expect(err).toBeInstanceOf(GateError)
    expect(err.message).toMatch(/json-english: 3 of 3/)
  })

  test("a failing gate without findings is still a failure with a finding", async () => {
    const err = await gateWithRerequest({
      destPath: "x.json",
      fileType: "markdown",
      english: "x",
      content: "x",
      sanitize: async (t) => t,
      gate: async () => ({ ok: false, failures: [] }),
      translate: null,
    }).catch((e) => e)
    expect(err).toBeInstanceOf(GateError)
    expect(err.message).toMatch(/gate failed without a finding/)
  })
})
