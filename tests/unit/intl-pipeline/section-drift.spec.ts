/**
 * Defects from the 2026-12-02 runs (PRs #20051, #20052, #20060): unchanged
 * paragraphs reworded when their section was retranslated, rendered
 * frontmatter keys (`metaTitle`, `breadcrumb`) shipped in English, and a
 * manifest commit CI could not resolve forcing a full retranslation.
 */

import { execFileSync } from "child_process"

import { parseMarkdown, serialize } from "intl-content-tree"
import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { getLlmSectionIds, pipeline } from "@/scripts/intl-pipeline"
import { englishFrontmatter } from "@/scripts/intl-pipeline/lib/gates"
import {
  buildMarkdownManifest,
  englishForManifest,
} from "@/scripts/intl-pipeline/lib/llm/manifest-adapter"
import { TRANSLATABLE_ATTRIBUTES } from "@/scripts/intl-pipeline/lib/shared-patterns"
import { restoreUnchangedBlocks } from "@/scripts/intl-pipeline/pipeline"

test.describe("paragraphs English left unchanged", () => {
  const enA =
    "## Proofs {#proofs}\n\nA statement is sound.\n\nThe cave story.\n\n- complete\n- sound\n"
  const enB = enA.replace("The cave story.", "The cave story, extended.")
  const locA =
    "## Beweise {#proofs}\n\nEine Aussage ist korrekt.\n\nDie Höhlengeschichte.\n\n- vollständig\n- korrekt\n"
  // The model reworded the whole section, not just the changed paragraph
  const merged =
    "## Beweise {#proofs}\n\nEine Aussage ist stichhaltig.\n\nDie erweiterte Höhlengeschichte.\n\n- vollständig\n- stichhaltig\n"

  test("keep the locale's wording", () => {
    expect(restoreUnchangedBlocks(enA, enB, locA, merged)).toBe(
      "## Beweise {#proofs}\n\nEine Aussage ist korrekt.\n\nDie erweiterte Höhlengeschichte.\n\n- vollständig\n- korrekt\n"
    )
  })

  test("map past a paragraph English inserted", () => {
    const enB2 = enA.replace("The cave story.", "New.\n\nThe cave story.")
    const merged2 =
      "## Beweise {#proofs}\n\nEine Aussage ist stichhaltig.\n\nNeu.\n\nDie Höhlengeschichten.\n\n- vollständig\n- stichhaltig\n"
    expect(restoreUnchangedBlocks(enA, enB2, locA, merged2)).toBe(
      "## Beweise {#proofs}\n\nEine Aussage ist korrekt.\n\nNeu.\n\nDie Höhlengeschichte.\n\n- vollständig\n- korrekt\n"
    )
  })

  test("leave a section alone when the locale's blocks don't mirror English", () => {
    const joined =
      "## Beweise {#proofs}\n\nEine Aussage ist korrekt. Die Höhlengeschichte.\n\n- vollständig\n- korrekt\n"
    expect(restoreUnchangedBlocks(enA, enB, joined, merged)).toBe(merged)
  })

  test("leave a section alone when the merge's blocks don't mirror English", () => {
    const short =
      "## Beweise {#proofs}\n\nEine Behauptung ist stichhaltig.\n\n- lückenlos\n- stichhaltig\n"
    expect(restoreUnchangedBlocks(enA, enB, locA, short)).toBe(short)
  })

  test("prefer the fresh translation over a locale block still in English", () => {
    const partly = locA.replace(
      "Eine Aussage ist korrekt.",
      "A statement is sound."
    )
    expect(restoreUnchangedBlocks(enA, enB, partly, merged)).toContain(
      "Eine Aussage ist stichhaltig."
    )
  })

  test("a locale block left in an older English wording is not restored", () => {
    const a =
      "## S {#s}\n\nValidators propose and attest to blocks on the network.\n\nOld.\n"
    const b = a.replace("Old.", "New.")
    const loc =
      "## S {#s}\n\nValidators propose and vote on blocks on the network.\n\nAlt.\n"
    const m =
      "## S {#s}\n\nValidatoren schlagen Blöcke im Netzwerk vor und bestätigen sie.\n\nNeu.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(m)
  })

  test("a list whose item count differs is not swapped", () => {
    const locMore = locA.replace("- korrekt\n", "- korrekt\n- extra\n")
    expect(restoreUnchangedBlocks(enA, enB, locMore, merged)).toBe(merged)
  })

  test("blank lines inside a fence don't split blocks", () => {
    const fence = "```js\nconst a = 1\n\nconst b = 2\n```"
    const a = `## Code {#code}\n\nIntro.\n\n${fence}\n\nOutro.\n`
    const b = a.replace("Outro.", "Outro, new.")
    const loc = `## Code {#code}\n\nEinleitung.\n\n${fence}\n\nSchluss.\n`
    const m = `## Code {#code}\n\nEinleitungen.\n\n${fence}\n\nNeuer Schluss.\n`
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(
      `## Code {#code}\n\nEinleitung.\n\n${fence}\n\nNeuer Schluss.\n`
    )
  })

  test("pipeline restores them after a section retranslation", () => {
    const out = pipeline(enA, enB, locA, "markdown", (id) =>
      id === "proofs" ? merged.split("\n").slice(2).join("\n") : ""
    )
    expect(out).toContain("Eine Aussage ist korrekt.")
    expect(out).toContain("Die erweiterte Höhlengeschichte.")
    expect(out).toContain("- vollständig\n- korrekt")
  })

  test("the preamble is covered too", () => {
    const a =
      "---\ntitle: T\n---\n\nIntro one.\n\nIntro two.\n\n## S {#s}\n\nX.\n"
    const b = a.replace("Intro two.", "Intro two, new.")
    const loc =
      "---\ntitle: T\n---\n\nEinleitung eins.\n\nEinleitung zwei.\n\n## S {#s}\n\nX.\n"
    const m =
      "---\ntitle: T\n---\n\nEinleitung Nummer eins.\n\nEinleitung zwei, neu.\n\n## S {#s}\n\nX.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toContain(
      "Einleitung eins.\n\nEinleitung zwei, neu."
    )
  })

  test("a merge and a split in one section keep the fresh translation", () => {
    const p = (n: number) =>
      `English paragraph number ${n}, long enough to count as real prose here.`
    const a = `## S {#s}\n\n${[p(1), p(2), p(3), `${p(4)} ${p(5)}`, p(6)].join("\n\n")}\n`
    const b = a.replace(p(3), "Changed paragraph three.")
    const l = (n: number) =>
      `Deutscher Absatz Nummer ${n}, lang genug, um hier als echter Text zu gelten.`
    // Paragraphs 2+3 merged, 4+5 split: shapes still match English A
    const loc = `## S {#s}\n\n${[l(1), `${l(2)} ${l(3)}`, l(4), l(5), l(6)].join("\n\n")}\n`
    const m = `## S {#s}\n\n${["M1.", "M2.", "M3.", "M4 M5.", "M6."].join("\n\n")}\n`
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(m)
  })

  test("a merge whose blocks are misplaced keeps the fresh translation", () => {
    const a = "## S {#s}\n\nAlpha one.\n\nBeta two.\n\nGamma three.\n"
    const b = a.replace("Beta two.", "Beta two CHANGED with new facts.")
    const loc = "## S {#s}\n\nAlpha eins.\n\nBeta zwei.\n\nGamma drei.\n"
    // Joined the first two blocks and split the third: same shapes as English
    const joined =
      "## S {#s}\n\nAlpha eins. Beta zwei GEAENDERT mit neuen Fakten.\n\nGamma\n\ndrei.\n"
    expect(restoreUnchangedBlocks(a, b, loc, joined)).toBe(joined)
    const swapped =
      "## S {#s}\n\nBeta zwei GEAENDERT.\n\nAlpha eins (neu).\n\nGamma drei.\n"
    expect(restoreUnchangedBlocks(a, b, loc, swapped)).toBe(swapped)
  })

  test("near-identical paragraphs the model swapped keep the update", () => {
    const main = (n: number) =>
      `On mainnet, a validator can stake at most ${n} ETH under the current rules of the protocol.`
    const test_ = (n: number) =>
      `On the testnet, a validator can stake at most ${n} ETH under the current rules of the protocol.`
    const de = (net: string, n: number) =>
      `Im ${net} kann ein Validator nach den aktuellen Regeln des Protokolls höchstens ${n} ETH einsetzen.`
    const a = `## S {#s}\n\n${main(32)}\n\n${test_(64)}\n`
    const b = `## S {#s}\n\n${main(32)}\n\n${test_(96)}\n`
    const loc = `## S {#s}\n\n${de("Mainnet", 32)}\n\n${de("Testnet", 64)}\n`
    // The model put the updated testnet paragraph first
    const m = `## S {#s}\n\n${de("Testnet", 96)}\n\n${de("Mainnet", 32)}\n`
    const out = restoreUnchangedBlocks(a, b, loc, m)
    expect(out).toContain("96 ETH")
    expect(out.split(de("Mainnet", 32)).length - 1).toBe(1)
  })

  test("unchanged items of a list with one changed item keep the locale's wording", () => {
    const a =
      "## S {#s}\n\n- **Live**: the wallet is live and used by real people today.\n- **Fees**: the wallet supports EIP-1559 transactions.\n- **Team**: an active team maintains the wallet.\n"
    const b = a.replace(
      "supports EIP-1559 transactions.",
      "lets users set fee market fields on Mainnet."
    )
    const loc =
      "## S {#s}\n\n- **Live**: Die Wallet ist live und wird heute von echten Menschen genutzt.\n- **Gebühren**: Die Wallet unterstützt EIP-1559-Transaktionen.\n- **Team**: Ein aktives Team pflegt die Wallet.\n"
    const m =
      "## S {#s}\n\n- **Live**: Die Wallet ist live und wird heute von realen Menschen genutzt.\n- **Gebühren**: Die Wallet lässt Nutzer Gebührenmarkt-Felder im Mainnet setzen.\n- **Team**: Ein aktives Team betreut die Wallet.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(
      "## S {#s}\n\n- **Live**: Die Wallet ist live und wird heute von echten Menschen genutzt.\n- **Gebühren**: Die Wallet lässt Nutzer Gebührenmarkt-Felder im Mainnet setzen.\n- **Team**: Ein aktives Team pflegt die Wallet.\n"
    )
  })

  test("a list item English added maps past it", () => {
    const a =
      "## S {#s}\n\n- First item that is long enough to compare.\n- Third item that is long enough to compare.\n"
    const b = a.replace(
      "- Third",
      "- Second item English added in this change.\n- Third"
    )
    const loc =
      "## S {#s}\n\n- Erster Punkt, lang genug zum Vergleichen.\n- Dritter Punkt, lang genug zum Vergleichen.\n"
    const m =
      "## S {#s}\n\n- Erster Eintrag, lang genug zum Vergleichen.\n- Zweiter Punkt, den Englisch hinzufügte.\n- Dritter Eintrag, lang genug zum Vergleichen.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(
      "## S {#s}\n\n- Erster Punkt, lang genug zum Vergleichen.\n- Zweiter Punkt, den Englisch hinzufügte.\n- Dritter Punkt, lang genug zum Vergleichen.\n"
    )
  })

  test("a list whose locale items don't mirror English is left alone", () => {
    // Same block shape (3 lines, 3 items), but English nests the second item
    const a =
      "## S {#s}\n\n- Alpha item that is long enough to carry most of the text in this list.\n  - Beta.\n- Gamma item long enough here.\n"
    const b = a.replace("Gamma item", "Gamma item changed")
    const loc =
      "## S {#s}\n\n- Alpha Punkt, lang genug, um den meisten Text dieser Liste zu tragen.\n- Beta.\n- Gamma Punkt lang genug hier.\n"
    const m =
      "## S {#s}\n\n- Alpha Eintrag, lang genug, um den meisten Text dieser Liste zu tragen.\n  - Beta.\n- Gamma geänderter Punkt hier.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(m)
  })

  test("a paragraph opening with an RTL number span still counts as text", () => {
    const a =
      "## S {#s}\n\nFollow this guide in 5 minutes to get started.\n\nOld.\n"
    const b = a.replace("Old.", "New.")
    const loc =
      '## S {#s}\n\n<span dir="ltr">5</span> منٹ میں شروع کرنے کے لیے اس گائیڈ پر عمل کریں۔\n\nپرانا۔\n'
    const m =
      '## S {#s}\n\n<span dir="ltr">5</span> منٹ میں آغاز کے لیے اس گائیڈ پر عمل کریں۔\n\nنیا۔\n'
    expect(restoreUnchangedBlocks(a, b, loc, m)).toContain(
      "منٹ میں شروع کرنے کے لیے"
    )
  })

  test("near-twin paragraphs the model swapped keep a numberless update", () => {
    const en = (net: string, state: string) =>
      `Account recovery is ${state} by default on ${net}, so users should check their wallet settings first.`
    const a = `## S {#s}\n\n${en("mainnet", "enabled")}\n\n${en("testnet", "enabled")}\n`
    const b = `## S {#s}\n\n${en("mainnet", "enabled")}\n\n${en("testnet", "disabled")}\n`
    const locMain =
      "Die Kontowiederherstellung ist im Mainnet standardmäßig aktiviert, daher sollten Nutzer zuerst ihre Wallet-Einstellungen prüfen."
    // An older wording of the testnet paragraph
    const locTest =
      "Im Testnet ist die Wiederherstellung von Konten von Haus aus eingeschaltet; prüfen Sie vorab die Einstellungen."
    const loc = `## S {#s}\n\n${locMain}\n\n${locTest}\n`
    // Swapped: the testnet update copies the mainnet wording, the mainnet one drifts
    const newTest =
      "Die Kontowiederherstellung ist im Testnet standardmäßig deaktiviert, daher sollten Nutzer zuerst ihre Wallet-Einstellungen prüfen."
    const newMain =
      "Im Mainnet ist die Wiederherstellung von Konten standardmäßig eingeschaltet; Nutzer sollten zuerst die Wallet-Einstellungen prüfen."
    const m = `## S {#s}\n\n${newTest}\n\n${newMain}\n`
    const out = restoreUnchangedBlocks(a, b, loc, m)
    expect(out).toContain("deaktiviert")
  })

  test("near-twin list items the model swapped keep the update", () => {
    const a =
      "## S {#s}\n\n- Account recovery is enabled by default on mainnet for every wallet.\n- Account recovery is enabled by default on testnet for every wallet.\n- Wallets list their supported networks.\n"
    const b = a.replace(
      "enabled by default on testnet",
      "disabled by default on testnet"
    )
    const loc =
      "## S {#s}\n\n- Die Kontowiederherstellung ist im Mainnet für jede Wallet standardmäßig aktiviert.\n- Im Testnet ist die Wiederherstellung von Konten bei allen Wallets von Haus aus eingeschaltet.\n- Wallets nennen ihre unterstützten Netzwerke.\n"
    const m =
      "## S {#s}\n\n- Die Kontowiederherstellung ist im Testnet für jede Wallet standardmäßig deaktiviert.\n- Im Mainnet ist die Wiederherstellung von Konten bei allen Wallets standardmäßig eingeschaltet.\n- Wallets führen ihre unterstützten Netzwerke auf.\n"
    const out = restoreUnchangedBlocks(a, b, loc, m)
    expect(out).toContain("deaktiviert")
    // The dissimilar item is still restored
    expect(out).toContain("Wallets nennen ihre unterstützten Netzwerke.")
  })

  test("a paragraph twin of a changed list item keeps the fresh translation", () => {
    const a =
      "## S {#s}\n\nAccount recovery is enabled by default on mainnet for every wallet.\n\n- Account recovery is enabled by default on testnet for every wallet.\n- Wallets list their supported networks.\n"
    const b = a.replace(
      "enabled by default on testnet",
      "disabled by default on testnet"
    )
    const loc =
      "## S {#s}\n\nDie Kontowiederherstellung ist im Mainnet für jede Wallet standardmäßig aktiviert.\n\n- Im Testnet ist die Wiederherstellung von Konten bei allen Wallets eingeschaltet.\n- Wallets nennen ihre unterstützten Netzwerke.\n"
    const m =
      "## S {#s}\n\nDie Kontowiederherstellung ist im Mainnet für jede Wallet standardmäßig eingeschaltet.\n\n- Im Testnet ist die Wiederherstellung von Konten bei allen Wallets deaktiviert.\n- Wallets führen ihre unterstützten Netzwerke auf.\n"
    const out = restoreUnchangedBlocks(a, b, loc, m)
    expect(out).toContain("standardmäßig eingeschaltet.")
    expect(out).toContain("Wallets nennen ihre unterstützten Netzwerke.")
  })

  test("a long item of a list with one short changed item is still restored", () => {
    const a =
      "## S {#s}\n\n- The wallet must be maintained by an active team that ships regular releases and answers user reports.\n- It is open source.\n"
    const b = a.replace("It is open source.", "It is fully open source.")
    const loc =
      "## S {#s}\n\n- Die Wallet muss von einem aktiven Team gepflegt werden, das regelmäßig Versionen veröffentlicht und Nutzermeldungen beantwortet.\n- Sie ist quelloffen.\n"
    const m =
      "## S {#s}\n\n- Die Wallet muss von einem aktiven Team betreut werden, das regelmäßig Releases veröffentlicht und auf Nutzermeldungen antwortet.\n- Sie ist vollständig quelloffen.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toContain(
      "gepflegt werden, das regelmäßig Versionen veröffentlicht und Nutzermeldungen beantwortet."
    )
  })

  test("a fence the merge corrected is not put back stale", () => {
    const fence = (call: string) =>
      `\`\`\`js\nprovider.${call}(event, callback)\n\`\`\``
    const a = `## S {#s}\n\nRemove the listener like this:\n\n${fence("removeListener")}\n\nOld note.\n`
    const b = a.replace("Old note.", "New note.")
    const loc = `## S {#s}\n\nEntferne den Listener so:\n\n${fence("addListener")}\n\nAlte Notiz.\n`
    const m = `## S {#s}\n\nEntferne den Listener so:\n\n${fence("removeListener")}\n\nNeue Notiz.\n`
    expect(restoreUnchangedBlocks(a, b, loc, m)).toContain("removeListener")
  })

  test("a restored list item takes the merge's list marker", () => {
    const a =
      "## S {#s}\n\n- **Live**: the wallet is live and used by real people today.\n- **Fees**: the wallet supports EIP-1559 transactions.\n- **Team**: an active team maintains the wallet.\n"
    const b = a.replace(
      "supports EIP-1559 transactions.",
      "lets users set fee market fields on Mainnet."
    )
    const loc =
      "## S {#s}\n\n* **Live**: Die Wallet ist live und wird heute von echten Menschen genutzt.\n* **Gebühren**: Die Wallet unterstützt EIP-1559-Transaktionen.\n* **Team**: Ein aktives Team pflegt die Wallet.\n"
    const m =
      "## S {#s}\n\n- **Live**: Die Wallet ist live und wird heute von realen Menschen genutzt.\n- **Gebühren**: Die Wallet lässt Nutzer Gebührenmarkt-Felder im Mainnet setzen.\n- **Team**: Ein aktives Team betreut die Wallet.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(
      "## S {#s}\n\n- **Live**: Die Wallet ist live und wird heute von echten Menschen genutzt.\n- **Gebühren**: Die Wallet lässt Nutzer Gebührenmarkt-Felder im Mainnet setzen.\n- **Team**: Ein aktives Team pflegt die Wallet.\n"
    )
  })

  test("an unrelated paragraph beside a changed one is still restored", () => {
    const a =
      "## S {#s}\n\nValidators propose blocks and attest to the blocks of others.\n\nThe deposit contract holds the staked ether on mainnet.\n"
    const b = a.replace(
      "holds the staked ether",
      "records every deposit of staked ether"
    )
    const loc =
      "## S {#s}\n\nValidatoren schlagen Blöcke vor und bestätigen die Blöcke anderer.\n\nDer Einzahlungsvertrag verwahrt das gestakte Ether im Mainnet.\n"
    const m =
      "## S {#s}\n\nValidatoren schlagen Blöcke vor und attestieren die Blöcke anderer.\n\nDer Einzahlungsvertrag erfasst jede Einzahlung von gestaktem Ether im Mainnet.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toContain(
      "bestätigen die Blöcke anderer."
    )
  })

  test("a block whose links differ from English is not restored", () => {
    const a = "## S {#s}\n\nSee [docs](/a/).\n\nOld.\n"
    const b = a.replace("Old.", "New.")
    const loc = "## S {#s}\n\nSiehe [Doku](/b/).\n\nAlt.\n"
    const m = "## S {#s}\n\nSiehe die [Doku](/a/).\n\nNeu.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(m)
  })

  test("a whitespace-only English edit is not undone", () => {
    const a = "## S {#s}\n\nLine one  \nline two\n\nOld.\n"
    const b = "## S {#s}\n\nLine one\nline two\n\nNew.\n"
    const loc = "## S {#s}\n\nZeile eins  \nZeile zwei\n\nAlt.\n"
    const m = "## S {#s}\n\nZeile eins\nZeile zwei\n\nNeu.\n"
    expect(restoreUnchangedBlocks(a, b, loc, m)).toBe(m)
  })
})

test.describe("rendered frontmatter keys", () => {
  const body = "\n## Section {#sec}\n\nBody.\n"
  const fm = (metaTitle: string, breadcrumb: string) =>
    `---\ntitle: "Web3"\nmetaTitle: "${metaTitle}"\nbreadcrumb: "${breadcrumb}"\n---\n${body}`
  const enA = fm("Web3 and the internet", "Web3")
  const enB = fm("web3 and the internet", "web3")
  const locA = fm("Web3 und das Internet", "Web3 (de)")

  test("an edited metaTitle or breadcrumb goes to the model", () => {
    expect(getLlmSectionIds(enA, enB, "markdown").sort()).toEqual([
      "frontmatter:breadcrumb",
      "frontmatter:metaTitle",
    ])
  })

  test("and is written translated", () => {
    const out = pipeline(enA, enB, locA, "markdown", (id, text) =>
      id === "frontmatter:metaTitle" ? "web3 und das Internet" : text
    )
    expect(out).toContain('metaTitle: "web3 und das Internet"')
  })

  const gate = (output: string, baseline = locA) =>
    englishFrontmatter({
      destPath: "x.md",
      fileType: "markdown",
      english: enB,
      output,
      baseline,
      baselineEnglish: enA,
      mode: "incremental",
    })

  test("the gate fails English where the locale had a translation", () => {
    expect(gate(fm("web3 and the internet", "web3 (de)"))).toEqual([
      "frontmatter-english: metaTitle",
    ])
  })

  test("the gate allows a name, which rightly stays as it is", () => {
    const name = (title: string) => `---\ntitle: "${title}"\n---\n${body}`
    expect(
      englishFrontmatter({
        destPath: "x.md",
        fileType: "markdown",
        english: name("EVM"),
        output: name("EVM"),
        baseline: name("Máquina Virtual de Ethereum"),
        baselineEnglish: name("Ethereum Virtual Machine"),
        mode: "incremental",
      })
    ).toEqual([])
  })

  test("the gate checks a Title Case value too", () => {
    const meta = (v: string) => `---\nmetaTitle: ${v}\n---\n${body}`
    expect(
      englishFrontmatter({
        destPath: "x.md",
        fileType: "markdown",
        english: meta("Payments on Ethereum"),
        output: meta("Payments on Ethereum"),
        baseline: meta("Zahlungen auf Ethereum"),
        baselineEnglish: meta("Payments with Ethereum"),
        mode: "incremental",
      })
    ).toEqual(["frontmatter-english: metaTitle"])
  })

  test("the gate allows a value the locale already kept in English", () => {
    expect(gate(enB, fm("Web3 and the internet", "Web3"))).toEqual([])
  })
})

test.describe("englishForManifest", () => {
  const file = "public/content/web3/index.md"
  const head = execFileSync("git", ["show", `HEAD:${file}`], {
    encoding: "utf-8",
  })

  test("reads the manifest's own commit", () => {
    const sha = execFileSync("git", ["rev-parse", "HEAD"], {
      encoding: "utf-8",
    }).trim()
    const found = englishForManifest(
      buildMarkdownManifest(head, file, sha),
      file,
      "markdown"
    )
    expect(found).toMatchObject({ content: head, sha, recovered: false })
  })

  test("finds an unresolvable commit's English by rootHash", () => {
    const found = englishForManifest(
      buildMarkdownManifest(head, file, "f".repeat(40)),
      file,
      "markdown"
    )
    expect(found?.recovered).toBe(true)
    expect(found?.content).toBe(head)
  })

  test("a matching rootHash is not enough: the whole tree must match", () => {
    // roadmap/pectra/7702 has revisions that differ only in a heading's
    // wording or anchor and share a rootHash
    const manifest = JSON.parse(
      buildMarkdownManifest(head, file, "f".repeat(40))
    )
    const [first] = Object.values(manifest.tree.children) as Array<{
      labelHash?: string
      anchorHash: string
    }>
    first.anchorHash = "0".repeat(12)
    expect(
      englishForManifest(JSON.stringify(manifest), file, "markdown", 5)
    ).toBeNull()
  })

  test("a manifest hashed before metaTitle became translatable is found", () => {
    const legacy = TRANSLATABLE_ATTRIBUTES.filter(
      (a) => !["metaTitle", "breadcrumb", "summary"].includes(a)
    )
    const tree = parseMarkdown(head, {
      depth: "element",
      translatableAttributes: legacy,
    })
    const manifest = {
      ...serialize(tree, file),
      sourceCommitSha: "f".repeat(40),
    }
    expect(head).toContain("metaTitle:")
    const found = englishForManifest(JSON.stringify(manifest), file, "markdown")
    expect(found?.recovered).toBe(true)
    expect(found?.content).toBe(head)
  })
})
