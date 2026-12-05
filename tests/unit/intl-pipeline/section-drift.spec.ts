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
import { planIncrementalBatches } from "@/scripts/intl-pipeline/lib/llm/plan"
import { TRANSLATABLE_ATTRIBUTES } from "@/scripts/intl-pipeline/lib/shared-patterns"
import {
  keptMarkerLoss,
  liftUnchangedBlocks,
  restoreKeptBlocks,
} from "@/scripts/intl-pipeline/pipeline"

test.describe("units English left unchanged", () => {
  const enA =
    "A statement is sound when it holds.\n\nThe cave story.\n\n- complete proofs\n- sound proofs"
  const enB = enA.replace("The cave story.", "The cave story, extended.")
  const loc =
    "Eine Aussage ist korrekt, wenn sie gilt.\n\nDie Höhlengeschichte.\n\n- vollständige Beweise\n- korrekte Beweise"

  test("are lifted to markers, and only changed units go to the model", () => {
    const { prose, kept } = liftUnchangedBlocks(enB, enA, loc)
    expect(prose).toBe(
      "<!-- KEEP_BLOCK_0 -->\n\nThe cave story, extended.\n\n<!-- KEEP_BLOCK_1 -->"
    )
    expect(kept).toEqual([
      "Eine Aussage ist korrekt, wenn sie gilt.",
      "- vollständige Beweise\n- korrekte Beweise",
    ])
  })

  test("are put back by marker", () => {
    const { prose, kept } = liftUnchangedBlocks(enB, enA, loc)
    const reply =
      "<!-- KEEP_BLOCK_0 -->\n\nDie erweiterte Höhlengeschichte.\n\n<!-- KEEP_BLOCK_1 -->"
    expect(restoreKeptBlocks(reply, { kept, sent: prose }, "x")).toBe(
      "Eine Aussage ist korrekt, wenn sie gilt.\n\nDie erweiterte Höhlengeschichte.\n\n- vollständige Beweise\n- korrekte Beweise"
    )
  })

  test("a reply that drops, repeats, reorders or inlines a marker, or empties a change, is rejected", () => {
    const { prose } = liftUnchangedBlocks(enB, enA, loc)
    const bad = {
      dropped: "<!-- KEEP_BLOCK_0 -->\n\nNeu.",
      repeated:
        "<!-- KEEP_BLOCK_0 -->\n\nNeu.\n\n<!-- KEEP_BLOCK_0 -->\n\n<!-- KEEP_BLOCK_1 -->",
      swapped: "<!-- KEEP_BLOCK_1 -->\n\nNeu.\n\n<!-- KEEP_BLOCK_0 -->",
      inlined: "<!-- KEEP_BLOCK_0 --> Neu.\n\n<!-- KEEP_BLOCK_1 -->",
      markersOnly: "<!-- KEEP_BLOCK_0 -->\n\n<!-- KEEP_BLOCK_1 -->",
      stray:
        "<!-- KEEP_BLOCK_0 -->\n\nNeu.\n\n<!-- KEEP_BLOCK_00 -->\n\n<!-- KEEP_BLOCK_1 -->",
      added: "Extra.\n\n<!-- KEEP_BLOCK_0 -->\n\nNeu.\n\n<!-- KEEP_BLOCK_1 -->",
    }
    for (const reply of Object.values(bad))
      expect(keptMarkerLoss(prose, reply)).not.toBeNull()
    expect(
      keptMarkerLoss(
        prose,
        "<!-- KEEP_BLOCK_0 -->\n\nNeu.\n\n<!-- KEEP_BLOCK_1 -->"
      )
    ).toBeNull()
    expect(() =>
      restoreKeptBlocks(bad.markersOnly, { kept: ["a", "b"], sent: prose }, "x")
    ).toThrow(/does not match the section sent/)
  })

  test("a reply dropping prose next to a code marker, or merging kept paragraphs, is rejected", () => {
    const sent =
      "<!-- KEEP_BLOCK_0 -->\n\nChanged paragraph.\n\n<!-- CODE_BLOCK_0 -->\n\n<!-- KEEP_BLOCK_1 -->"
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\n\n<!-- CODE_BLOCK_0 -->\n\n<!-- KEEP_BLOCK_1 -->"
      )
    ).not.toBeNull()
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\nGeänderter Absatz.\n<!-- CODE_BLOCK_0 -->\n<!-- KEEP_BLOCK_1 -->"
      )
    ).not.toBeNull()
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\n\n<!-- CODE_BLOCK_0 -->\n\nGeänderter Absatz.\n\n<!-- KEEP_BLOCK_1 -->"
      )
    ).not.toBeNull()
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\n\nGeänderter Absatz.\n\n<!-- CODE_BLOCK_0 -->\n\n<!-- KEEP_BLOCK_1 -->"
      )
    ).toBeNull()
  })

  test("a marker in a section with nothing kept, or a marker alias, is rejected", () => {
    expect(
      keptMarkerLoss("Title", "Neuer Titel <!-- KEEP_BLOCK_0 -->")
    ).not.toBeNull()
    expect(keptMarkerLoss("Title", "<!-- KEEP_BLOCK_0 -->")).not.toBeNull()
    expect(
      keptMarkerLoss(
        "<!-- KEEP_BLOCK_0 -->\n\nNew.",
        "<!-- KEEP_BLOCK_00 -->\n\nNeu."
      )
    ).not.toBeNull()
  })

  test("a reply that drops a list item, changes bullets or uses a case-changed marker is rejected", () => {
    const sent = "<!-- KEEP_BLOCK_0 -->\n- Second item.\n- Third item."
    expect(
      keptMarkerLoss(sent, "<!-- KEEP_BLOCK_0 -->\n- Zweiter Punkt.")
    ).not.toBeNull()
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\n* Zweiter Punkt.\n* Dritter Punkt."
      )
    ).not.toBeNull()
    expect(
      keptMarkerLoss(
        sent,
        "<!-- KEEP_BLOCK_0 -->\n- Zweiter Punkt.\n- Dritter Punkt. <!-- keep_block_0 -->"
      )
    ).not.toBeNull()
    expect(
      keptMarkerLoss("Title", "Titel <!-- Keep_Block_0 -->")
    ).not.toBeNull()
  })

  test("harmless variation passes: an echoed heading, blank lines by a fence or between items, spacing", () => {
    const sent =
      "<!-- KEEP_BLOCK_0 -->\n\nChanged paragraph.\n<!-- CODE_BLOCK_0 -->\n\n- First item.\n- Second item."
    const ok = [
      "## Beispiele {#examples}\n\n<!-- KEEP_BLOCK_0 -->\n\nGeänderter Absatz.\n<!-- CODE_BLOCK_0 -->\n\n- Erster Punkt.\n- Zweiter Punkt.",
      "<!-- KEEP_BLOCK_0 -->\n\nGeänderter Absatz.\n\n<!-- CODE_BLOCK_0 -->\n\n- Erster Punkt.\n\n- Zweiter Punkt.\n",
      "<!-- KEEP_BLOCK_0 -->\n\n\nGeänderter Absatz.\n<!-- CODE_BLOCK_0 -->\n\n-   Erster Punkt.\n-   Zweiter Punkt.",
    ]
    for (const reply of ok) expect(keptMarkerLoss(sent, reply)).toBeNull()
    // Two paragraphs merged into one is still caught
    expect(
      keptMarkerLoss(
        "<!-- KEEP_BLOCK_0 -->\n\nOne.\n\nTwo.",
        "<!-- KEEP_BLOCK_0 -->\n\nEins. Zwei."
      )
    ).not.toBeNull()
  })

  test("kept text is restored before placeholders expand", () => {
    const sent = "<!-- KEEP_BLOCK_0 -->\n\n<!-- CODE_BLOCK_0 -->"
    expect(
      restoreKeptBlocks(
        "<!-- KEEP_BLOCK_0 -->\n\n<!-- CODE_BLOCK_0 -->",
        { kept: ["Alter Absatz."], sent },
        "x"
      )
    ).toBe("Alter Absatz.\n\n<!-- CODE_BLOCK_0 -->")
  })

  test("a loose list continuation or an untagged fence is sent, not kept", () => {
    const a = "-   First item\n\n    Note under it\n\n-   Second item"
    const b = a.replace("First item", "First item, edited")
    const l = "* Erster Eintrag\n\n  Hinweis dazu\n\n* Zweiter Eintrag"
    expect(liftUnchangedBlocks(b, a, l).kept).toEqual([])
    const fa = "```\nSuccessful transfer\n```\n\nOld note here."
    const fb = fa.replace("Old note here.", "New note here.")
    const fl = "```\nÜberweisung erfolgreich\n```\n\nAlte Notiz hier."
    expect(liftUnchangedBlocks(fb, fa, fl).kept).toEqual([])
  })

  test("a multi-line list item under another marker is sent, not kept", () => {
    const a =
      "-   Deposits are enabled for all accounts today.\n    - Use your account.\n-   Withdrawals are disabled for now."
    const b = a.replace("disabled for now", "enabled from today")
    const l =
      "* Einzahlungen sind heute für alle Konten aktiviert.\n  * Verwenden Sie Ihr Konto.\n* Auszahlungen sind vorerst deaktiviert."
    expect(liftUnchangedBlocks(b, a, l).kept).toEqual([])
  })

  test("a list holding a fence is not split into items", () => {
    const a =
      "- Read the following settings.\n```yaml\n- legacy-mode\n- automatic\n```\n- Then save them in the panel."
    const b = a.replace("automatic", "manual")
    const l =
      "- Lies die folgenden Einstellungen.\n```yaml\n- altes-verfahren\n- automatisch\n```\n- Speichere sie dann im Panel."
    expect(liftUnchangedBlocks(b, a, l).kept).toEqual([])
  })

  test("an unchanged prose fence is kept", () => {
    const a =
      "```text\nConfirm your wallet address before sending.\n```\n\nOld note here."
    const b = a.replace("Old note here.", "New note here.")
    const l =
      "```text\nBestätigen Sie die Adresse Ihrer Wallet vor dem Senden.\n```\n\nAlte Notiz hier."
    expect(liftUnchangedBlocks(b, a, l).kept).toEqual([
      "```text\nBestätigen Sie die Adresse Ihrer Wallet vor dem Senden.\n```",
    ])
  })

  test("near-twin paragraphs can't trade places: the update is translated, the twin kept", () => {
    const en = (net: string, state: string) =>
      `Account recovery is ${state} by default on ${net}, so users should check their wallet settings first.`
    const a = `${en("mainnet", "enabled")}\n\n${en("testnet", "enabled")}`
    const b = `${en("mainnet", "enabled")}\n\n${en("testnet", "disabled")}`
    const l = `Die Kontowiederherstellung ist im Mainnet standardmäßig aktiviert.\n\nIm Testnet ist die Wiederherstellung eingeschaltet.`
    const { prose, kept } = liftUnchangedBlocks(b, a, l)
    expect(prose).toBe(`<!-- KEEP_BLOCK_0 -->\n\n${en("testnet", "disabled")}`)
    expect(kept).toEqual([
      "Die Kontowiederherstellung ist im Mainnet standardmäßig aktiviert.",
    ])
  })

  test("unchanged items of a changed list are kept, with the list's marker", () => {
    const a =
      "- **Live**: the wallet is live and used by real people today.\n- **Fees**: the wallet supports EIP-1559 transactions.\n- **Team**: an active team maintains the wallet."
    const b = a.replace(
      "supports EIP-1559 transactions.",
      "lets users set fee market fields on Mainnet."
    )
    const l =
      "* **Live**: Die Wallet ist live und wird heute genutzt.\n* **Gebühren**: Die Wallet unterstützt EIP-1559-Transaktionen.\n* **Team**: Ein aktives Team pflegt die Wallet."
    const { prose, kept } = liftUnchangedBlocks(b, a, l)
    expect(prose).toBe(
      "<!-- KEEP_BLOCK_0 -->\n- **Fees**: the wallet lets users set fee market fields on Mainnet.\n<!-- KEEP_BLOCK_1 -->"
    )
    expect(kept).toEqual([
      "- **Live**: Die Wallet ist live und wird heute genutzt.",
      "- **Team**: Ein aktives Team pflegt die Wallet.",
    ])
  })

  test("a section whose locale blocks don't mirror old English is sent whole", () => {
    const joined =
      "Eine Aussage ist korrekt, wenn sie gilt. Die Höhlengeschichte.\n\n- vollständige Beweise\n- korrekte Beweise"
    expect(liftUnchangedBlocks(enB, enA, joined)).toEqual({
      prose: enB,
      kept: [],
    })
  })

  test("a locale unit still in English, with other links or numbers, or with code is translated", () => {
    const a =
      "Validators propose and attest to blocks on the network.\n\nSee [docs](/a/) for 32 ETH.\n\n```js\nrun()\n```\n\nOld."
    const b = a.replace("Old.", "New.")
    const l =
      "Validators propose and vote on blocks on the network.\n\nSiehe [Doku](/b/) für 32 ETH.\n\n```js\nrun()\n```\n\nAlt."
    expect(liftUnchangedBlocks(b, a, l).kept).toEqual([])
  })

  test("a translated paragraph sharing a long URL with English is still kept", () => {
    const url = "https://github.com/alchemyplatform/modular-account"
    const a = `**Avoiding Vendor Lock-In**: a good implementation is vendor-neutral, like the [Modular Account](${url}).\n\nOld.`
    const b = a.replace("Old.", "New.")
    const l = `**Vermeidung von Vendor-Lock-in**: eine gute Implementierung ist anbieterneutral, wie der [Modular Account](${url}).\n\nAlt.`
    expect(liftUnchangedBlocks(b, a, l).kept).toHaveLength(1)
  })

  test("the planner sends markers, not the unchanged English", () => {
    const md = (body: string) =>
      `---\ntitle: T\nlang: de\n---\n\n## Proofs {#proofs}\n\n${body}\n`
    const plan = planIncrementalBatches({
      filePath: "public/content/x/index.md",
      fileType: "markdown",
      locale: "de",
      languageName: "German",
      englishContent: md(enB),
      localeContent: md(loc),
      englishAContent: md(enA),
      sectionIds: ["proofs"],
      glossaryTerms: new Map(),
    })
    const prompt = plan?.batches[0].prompt ?? ""
    expect(prompt).toContain("<!-- KEEP_BLOCK_0 -->")
    expect(prompt).toContain("The cave story, extended.")
    expect(prompt).not.toContain("A statement is sound when it holds.")
    expect(plan?.keptBlocks.get("proofs")?.kept).toHaveLength(2)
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
