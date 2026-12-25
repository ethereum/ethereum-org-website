// The agent copy of a page replaces each diagram tag with its figure as text.
// Values come from the models the players use, so a string that gains a
// param its model doesn't fill must fail here, not ship "{amount}" to agents.

import fs from "fs"
import path from "path"

import { expect, test } from "@playwright/test"

import { AGENT_TAG_TEXT } from "@/components/agent-tag-text"
import { DIAGRAM_FIGURE_TEXT } from "@/components/Diagrams/figure-text"

import { getFirstSentence, getVideoData } from "@/lib/utils/videos"

import en from "@/intl/en/component-diagrams.json"
import {
  componentAgentTags,
  createAgentText,
  toAgentMarkdown,
} from "@/lib/md/agent-markdown"
import {
  diagramAgentTags,
  diagramFigureText,
  diagramTextFromMessages,
} from "@/lib/md/diagram-text"

const text = diagramTextFromMessages("en", en)
const resolve = (markdown: string) =>
  toAgentMarkdown(markdown, {
    dir: "/content/developers/docs/gas/",
    tags: diagramAgentTags(DIAGRAM_FIGURE_TEXT, text),
  })

test("every diagram tag reads in full, with every value filled", async () => {
  for (const [tag, figure] of Object.entries(DIAGRAM_FIGURE_TEXT)) {
    const out = diagramFigureText(figure, 1, text)
    expect(out, tag).toMatch(/^\*\*Figure 1: .+\.\*\*\n\n.+\n\n.+/)
    expect(out, tag).not.toMatch(/[{}]/)
  }
})

test("every preset's description reads in full", async () => {
  for (const [tag, figure] of Object.entries(DIAGRAM_FIGURE_TEXT)) {
    for (const preset of "presets" in figure ? figure.presets : []) {
      const out = text.t(`${figure.prefix}-description`, preset.values(text))
      expect(text.t(preset.label), tag).toBeTruthy()
      expect(out, `${tag} ${preset.label}`).not.toMatch(/[{}]/)
    }
  }
})

test("presets with different descriptions each get a labelled block", async () => {
  const out = await resolve("<AsyncVaultDiagram />")
  expect(out).toMatch(
    /\n\n\*\*Deposit:\*\* .+requestDeposit.+\n\n\*\*Redeem:\*\* .+requestRedeem/
  )
  expect(out.match(/\*\*Figure/g)).toHaveLength(1)
  // The block figure's description reads the same in both scenarios.
  const block = await resolve("<BlockStateDiagram />")
  expect(block.split("\n\n")).toHaveLength(3)
  expect(block).not.toContain("All succeed")
})

test("figures are numbered in page order, and a written fig wins", async () => {
  const out = await resolve(
    ["<GasEvmDiagram />", "", "Text.", "", "<GasTxDiagram fig={5} />"].join(
      "\n"
    )
  )
  expect(out).toContain("**Figure 1: Gas inside the EVM.**")
  expect(out).toContain("**Figure 5: Message call.**")
  expect(out).toContain("intrinsic cost of 21,000 gas")
  expect(out).not.toContain("Diagram")
})

test("the description quotes the model's numbers", async () => {
  const out = await resolve("<VaultInterfaceDiagram />")
  expect(out).toContain("holds 1,050 assets for 1,000 shares, 1.05 assets")
})

test("numbers follow the locale", async () => {
  const ur = diagramTextFromMessages("ur", en)
  const out = await toAgentMarkdown("<GasEvmDiagram fig={2} />", {
    dir: "/content/translations/ur/developers/docs/gas/",
    tags: diagramAgentTags(DIAGRAM_FIGURE_TEXT, ur),
  })
  expect(out).toContain("**Figure ۲:")
  expect(out).toContain("۲۱٬۰۰۰")
})

test("code, inline code and indentation are respected", async () => {
  const out = await resolve(
    [
      "```jsx",
      "<GasTxDiagram />",
      "```",
      "Write `<GasTxDiagram />` on its own line.",
      "- Item",
      "  <GasTxDiagram />",
    ].join("\n")
  )
  expect(out).toContain("```jsx\n<GasTxDiagram />\n```")
  expect(out).toContain("Write `<GasTxDiagram />` on its own line.")
  expect(out).toContain("  **Figure 1: Message call.**")
})

test("relative links point back at the source's directory", async () => {
  const out = await resolve(
    '![Schematic](./gas.png) [EVM](../evm/) <img src="./a.png" />'
  )
  expect(out).toBe(
    '![Schematic](/content/developers/docs/gas/gas.png) [EVM](/content/developers/docs/evm/) <img src="/content/developers/docs/gas/a.png" />'
  )
  expect(await resolve("[Docs](/developers/docs/)")).toBe(
    "[Docs](/developers/docs/)"
  )
})

test("an unknown tag, an unsupported form or a missing value fails", async () => {
  await expect(resolve("<NewDiagram />")).rejects.toThrow(/no agent text entry/)
  await expect(resolve("<GasTxDiagram initialPreset='x' />")).rejects.toThrow(
    /stand alone/
  )
  await expect(resolve('<GasTxDiagram preset="x" />')).rejects.toThrow(
    /stand alone/
  )
  for (const fig of ["{x}", '""', "{1.5}", ""])
    await expect(
      resolve(`<GasTxDiagram fig${fig ? `=${fig}` : ""} />`)
    ).rejects.toThrow(/stand alone/)
  await expect(resolve("See <GasTxDiagram /> here.")).rejects.toThrow(
    /stand alone/
  )
  await expect(
    toAgentMarkdown("<GasEvmDiagram />", {
      dir: "/content/",
      tags: diagramAgentTags(
        { GasEvmDiagram: { prefix: "gas-evm", values: () => ({}) } },
        text
      ),
    })
  ).rejects.toThrow(/intrinsic/)
  await expect(
    toAgentMarkdown("<AsyncVaultDiagram />", {
      dir: "/content/",
      tags: diagramAgentTags(
        {
          AsyncVaultDiagram: {
            ...DIAGRAM_FIGURE_TEXT.AsyncVaultDiagram,
            presets: [
              ...DIAGRAM_FIGURE_TEXT.AsyncVaultDiagram.presets,
              { label: "token-vault-preset-mint", values: () => ({}) },
            ],
          },
        },
        text
      ),
    })
  ).rejects.toThrow(/step1|requestFn/)
})

test("a figure whose translation fails falls back to English, with a warning", async () => {
  const de = diagramTextFromMessages("de", {
    ...en,
    "gas-evm-description": "Vorher {renamed} Gas.",
    "gas-tx-caption": "{broken, plural, one {x}",
  })
  const warned: string[] = []
  const out = await toAgentMarkdown(
    [
      "<GasEvmDiagram />",
      "",
      "<GasTxDiagram />",
      "",
      "<AccountsDiagram />",
    ].join("\n"),
    {
      dir: "/content/translations/de/developers/docs/gas/",
      tags: diagramAgentTags(DIAGRAM_FIGURE_TEXT, de, {
        text,
        onFallback: (tag) => warned.push(tag),
      }),
    }
  )
  expect(warned).toEqual(["GasEvmDiagram", "GasTxDiagram"])
  expect(out).toContain("intrinsic cost of 21,000 gas")
  expect(out).toContain("**Figure 3:")
  await expect(
    toAgentMarkdown("<GasEvmDiagram />", {
      dir: "/content/",
      tags: diagramAgentTags(DIAGRAM_FIGURE_TEXT, de),
    })
  ).rejects.toThrow()
})

test("a caption can take its own values", async () => {
  const out = await resolve("<ErasureCodingDiagram />")
  expect(out).toContain(
    "Real blobs do the same with 4,096 values extended to 8,192"
  )
  expect(out).toContain("one of the 4 data values")
})

const messages = {
  demo: { "demo-title": "Upgrade {name}", "demo-link": "See <a>docs</a>." },
}
const agentText = (locale: string, extra: Record<string, string> = {}) =>
  createAgentText(locale, (namespace) => ({
    ...messages[namespace as keyof typeof messages],
    ...extra,
  }))
const writers = {
  Demo: (props: Record<string, string>, t: ReturnType<typeof agentText>) =>
    [
      t.t("demo", "demo-title", { name: props.name }),
      t.number(Number(props.id)),
      t.markup("demo", "demo-link", { a: (chunks) => `[${chunks}](/x/)` }),
      Object.keys(props).sort().join(","),
    ].join(" | "),
}

test("a component tag is written from its props", async () => {
  const out = await toAgentMarkdown(
    '- Item\n  <Demo name="altair" id={74240} isShipped />',
    { dir: "/content/", tags: componentAgentTags(writers, agentText("en")) }
  )
  expect(out).toBe(
    "- Item\n  Upgrade altair | 74,240 | See [docs](/x/). | id,isShipped,name"
  )
  expect(
    await toAgentMarkdown('<Demo name="a" id={1} fig={3} />', {
      dir: "/content/",
      tags: componentAgentTags(writers, agentText("en")),
    })
  ).toMatch(/\| fig,id,name$/)
  const ur = await toAgentMarkdown('<Demo name="x" id={2} />', {
    dir: "/content/",
    tags: componentAgentTags(writers, agentText("ur")),
  })
  expect(ur).toContain("| ۲ |")
})

test("a component tag that fails in a locale falls back to English", async () => {
  const warned: string[] = []
  const broken = agentText("de", { "demo-title": "Upgrade {renamed}" })
  const out = await toAgentMarkdown('<Demo name="altair" id={1} />', {
    dir: "/content/",
    tags: componentAgentTags(writers, broken, {
      text: agentText("en"),
      onFallback: (tag) => warned.push(tag),
    }),
  })
  expect(warned).toEqual(["Demo"])
  expect(out).toContain("Upgrade altair")
  await expect(
    toAgentMarkdown('<Demo name="altair" id={1} />', {
      dir: "/content/",
      tags: componentAgentTags(writers, broken),
    })
  ).rejects.toThrow(/line 1: <Demo \/>/)
})

test("a component tag with children or spread over lines fails", async () => {
  const tags = componentAgentTags(writers, agentText("en"))
  await expect(
    toAgentMarkdown('<Demo name="x">\nText\n</Demo>', { dir: "/", tags })
  ).rejects.toThrow(/stand alone/)
  await expect(
    toAgentMarkdown("<Demo\nname='x'\n/>", { dir: "/", tags })
  ).rejects.toThrow(/stand alone/)
})

const readMessages = (locale: string) => (namespace: string) =>
  JSON.parse(
    fs.readFileSync(path.join("src/intl", locale, `${namespace}.json`), "utf8")
  )
const siteTags = (locale = "en") =>
  componentAgentTags(
    AGENT_TAG_TEXT,
    createAgentText(locale, readMessages(locale))
  )

test("an upgrade summary lists its date, chain links, price and snapshot", async () => {
  const out = await toAgentMarkdown('<NetworkUpgradeSummary name="pectra" />', {
    dir: "/content/ethereum-forks/",
    tags: siteTags(),
  })
  expect(out).toBe(
    [
      "- May 7, 2025, 10:05:11 AM UTC",
      "- Block number: [22,431,084](https://eth.blockscout.com/block/22431084)",
      "- Epoch number: [364,032](https://beaconcha.in/epoch/364032)",
      "- Slot number: [11,649,024](https://beaconcha.in/slot/11649024)",
      "- ETH price: $2,222.00",
      "- [ethereum.org on waybackmachine](https://web.archive.org/web/20250414180015/https://ethereum.org/en/)",
    ].join("\n")
  )
  await expect(
    toAgentMarkdown('<NetworkUpgradeSummary name="nope" />', {
      dir: "/content/",
      tags: siteTags(),
    })
  ).rejects.toThrow(/no upgrade data/)
})

test("staking tags read in full on every staking page", async () => {
  for (const page of ["solo", "saas", "pools"]) {
    const out = await toAgentMarkdown(
      [
        `<StakingComparison page="${page}" />`,
        `<StakingConsiderations page="${page}" />`,
      ].join("\n\n"),
      { dir: "/content/", tags: siteTags() }
    )
    expect(out, page).toMatch(/\[.+\]\(\/staking\/(solo|saas|pools)\/\)/)
    expect(out, page).toMatch(/^- ✅ .+\n- ❌ .+/m)
    expect(out, page).not.toMatch(/[{}]|<[a-z]|page-staking-/)
  }
  await expect(
    toAgentMarkdown('<StakingComparison page="nope" />', {
      dir: "/content/",
      tags: siteTags(),
    })
  ).rejects.toThrow(/unknown staking page/)
})

test("the withdrawals comparison writes both tabs with their links", async () => {
  const out = await toAgentMarkdown("<WithdrawalsTabComparison />", {
    dir: "/content/staking/withdrawals/",
    tags: siteTags(),
  })
  expect(out).toContain("**Current stakers**")
  expect(out).toContain("[Beaconcha.in](https://beaconcha.in)")
  expect(out).toContain("A `0x00` prefix")
  expect(out).toContain("(https://launchpad.ethereum.org/)")
  expect(out).not.toMatch(/[{}<]/)
})

const write = (markdown: string, locale = "en") =>
  toAgentMarkdown(markdown, { dir: "/content/", tags: siteTags(locale) })

test("a video reads as its title, first sentence and transcript link", async () => {
  const out = await write('<VideoWatch slug="defi-future-of-finance" />')
  expect(out).toMatch(
    /^▶ \[.+\]\(https:\/\/www\.youtube\.com\/watch\?v=[\w-]+\)\n\n[^\n]+\.\n\n\[Watch with transcript\]\(\/videos\/defi-future-of-finance\/\)$/
  )
  expect(
    await write('<VideoWatch slug="defi-future-of-finance" startTime="263" />')
  ).toMatch(/\?v=[\w-]+&t=263\)/)
  await expect(write('<VideoWatch slug="no-such-video" />')).rejects.toThrow()
})

test("a video's first sentence ends at the locale's own full stop", async () => {
  for (const [first, rest] of [
    ["Version 1.5 is out.", " More follows."],
    ["这是第一句。", "这是第二句。"],
    ["यह पहला वाक्य है।", " यह दूसरा वाक्य है।"],
    ["یہ پہلا جملہ ہے۔", " یہ دوسرا جملہ ہے۔"],
  ])
    expect(getFirstSentence(first + rest)).toBe(first)

  const { frontmatter } = await getVideoData("ai-agents-interview-luna", "zh")
  const first = getFirstSentence(frontmatter.description)
  expect(first).not.toBe(frontmatter.description)
  expect(
    await write('<VideoWatch slug="ai-agents-interview-luna" />', "zh")
  ).toContain(`\n\n${first}\n\n`)
})

test("an EIP tag reads as its status, or nothing", async () => {
  expect(await write('<EipTag upgrade="glamsterdam" id={7732} />')).toMatch(
    /^_.+ inclusion_$|^_Included_$/
  )
  expect(await write('<EipTag upgrade="glamsterdam" id={1} />')).toBe("")
  await expect(write('<EipTag upgrade="nope" id={1} />')).rejects.toThrow(
    /unknown upgrade/
  )
})

test("product grids and lists read as linked items, in a stable order", async () => {
  const grid = (
    await write('<StakingProductsCardGrid category="pools" />')
  ).split("\n")
  expect(grid.length).toBeGreaterThan(1)
  expect(grid.every((line) => /^- \[.+\]\(https?:\/\/.+\)$/.test(line))).toBe(
    true
  )
  expect([...grid].sort((a, b) => a.localeCompare(b))).toEqual(grid)
  for (const tag of [
    '<AiAgentProductLists list="ai-agents" />',
    '<AiAgentProductLists list="chat" />',
    '<AiAgentProductLists list="dive-deeper" />',
    "<PredictionMarketLists />",
    "<RestakingList/>",
  ]) {
    const out = await write(tag)
    expect(out, tag).toMatch(/^- \[.+\]\(https:\/\/.+\): .+/)
    expect(out, tag).not.toMatch(/[{}]|<[a-z]|-title|-description/)
  }
  expect(await write('<AiAgentProductLists list="ai-agents" />')).toContain(
    "**one million TikTok followers**"
  )
  await expect(
    write('<StakingProductsCardGrid category="nope" />')
  ).rejects.toThrow(/unknown staking category/)
  await expect(write('<AiAgentProductLists list="nope" />')).rejects.toThrow(
    /unknown list/
  )
})

test("developer docs links read as the nested nav list", async () => {
  const out = await write(
    '<DeveloperDocsLinks headerId="foundational-topics" />'
  )
  expect(out).toContain(
    "- [Intro to Ethereum](/developers/docs/intro-to-ethereum/) – _A quick overview of Ethereum_"
  )
  expect(out).toMatch(/^ {2}- \[.+\]\(\/developers\/docs\/.+\)$/m)
  expect(out).not.toMatch(/docs-nav-/)
})

test("the solo staking widgets read as their copy and links", async () => {
  const steps = (await write("<StakingHowSoloWorks />")).split("\n")
  expect(steps).toHaveLength(6)
  expect(steps[0]).toMatch(/^1\. .*\[.+\]\(\/run-a-node\/\)/)
  expect(await write("<StakingGuides />")).toMatch(
    /^- \[.+\]\(https:\/\/.+\): .+/
  )
  const launchpad = await write("<StakingLaunchpadWidget />")
  expect(launchpad).toContain("(https://launchpad.ethereum.org)")
  expect(launchpad).toContain("(#node-and-client-tools)")
  expect(
    await write('<StakingCommunityCallout className="my-16" />')
  ).toContain("- [Discord](https://discord.gg/ethstaker)")
  expect(await write("<ProductDisclaimer />")).toMatch(/^> ⚠️ .*\*\*.+\*\*/)
  for (const tag of [
    "<StakingHowSoloWorks />",
    "<StakingGuides />",
    "<StakingLaunchpadWidget />",
  ])
    expect(await write(tag), tag).not.toMatch(/[{}]|<[a-z]|page-staking-/)
})

test("a tweet reads as a link to the post, and a bad id fails", async () => {
  expect(await write('<TweetEmbed id="1374069664297406467" />')).toBe(
    "[Twitter](https://x.com/i/status/1374069664297406467)"
  )
  await expect(write('<TweetEmbed id="x/1" />')).rejects.toThrow(
    /invalid tweet id/
  )
})

test("the whitepaper bridge and app stories read as their copy", async () => {
  const bridge = await write("<WhitepaperBridge />")
  expect(bridge).toContain("**2014**")
  expect(bridge.match(/^- /gm)).toHaveLength(6)
  const stories = await write("<WhatAreAppsStories />")
  expect(stories.match(/^> -- \*\*.+\*\*, .+$/gm)).toHaveLength(3)
  expect(stories.split("\n").every((line) => /^(>( .*)?)?$/.test(line))).toBe(
    true
  )
})

test("quizzes and widgets write nothing", async () => {
  for (const tag of [
    '<QuizWidget quizKey="defi" />',
    "<TranslationChartImage />",
    "<MatomoOptOut />",
  ])
    expect(await write(tag), tag).toBe("")
})
