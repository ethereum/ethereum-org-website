/**
 * Run 51194964601 (PR #20264): an edit to a few code lines in a lifted fence
 * sent every comment in it for a fresh translation, rewording unchanged ones
 * in all 24 locales. A comment whose English is unchanged now keeps the
 * locale's committed text; only new or changed comments reach the model.
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import {
  applyBlockComments,
  collectBlockComments,
  extractCodeFencesOnly,
} from "@/scripts/intl-pipeline/lib/llm/code-block-extractor"
import { translateFenceComments } from "@/scripts/intl-pipeline/lib/llm/gemini"
import {
  fenceCommentTranslations,
  planIncrementalBatches,
  proseComment,
} from "@/scripts/intl-pipeline/lib/llm/plan"

const section = (heading: string, prose: string, ...fences: string[]) =>
  [`## ${heading} {#usage}`, "", prose, "", ...fences.flatMap((f) => [f, ""])]
    .join("\n")
    .trimEnd() + "\n"

const js = (...lines: string[]) => ["```js", ...lines, "```"].join("\n")

const EN_A = section(
  "Usage",
  "Connect a wallet.",
  js(
    "// Connect to the provider",
    "const provider = new ethers.providers.Web3Provider(window.ethereum)",
    "// Sign a message",
    'await signer.signMessage("hi")'
  )
)

const LOCALE = section(
  "Verwendung",
  "Verbinde eine Wallet.",
  js(
    "// Mit dem Provider verbinden",
    "const provider = new ethers.providers.Web3Provider(window.ethereum)",
    "// Eine Nachricht signieren",
    'await signer.signMessage("hi")'
  )
)

const EN_B = EN_A.replace(
  "new ethers.providers.Web3Provider(window.ethereum)",
  "new ethers.BrowserProvider(window.ethereum)"
)

/** Plan the section, then run the comment pass with a stand-in model that prefixes `T:`. */
async function run(englishA: string, englishB: string, locale: string) {
  const plan = planIncrementalBatches({
    filePath: "x.md",
    fileType: "markdown",
    locale: "de",
    languageName: "German",
    englishContent: englishB,
    localeContent: locale,
    sectionIds: ["usage"],
    glossaryTerms: new Map(),
    englishAContent: englishA,
  })!
  const blocks = [...plan.codeBlocks.values()].flat()
  const prompts: string[] = []
  const tokens = await translateFenceComments({
    blocks,
    targetLanguage: "de",
    glossaryTerms: new Map(),
    filePath: "x.md",
    reuse: plan.commentReuse,
    call: async (prompt) => {
      prompts.push(prompt)
      const payload: Record<string, string> = JSON.parse(
        prompt.slice(prompt.lastIndexOf("\n\n{") + 2)
      )
      const reply = Object.fromEntries(
        Object.entries(payload).map(([k, v]) => [k, `T:${v}`])
      )
      return {
        text: JSON.stringify(reply),
        tokensUsed: { input: 1, output: 1 },
      }
    },
  })
  const sent = prompts.flatMap((p) =>
    Object.values(
      JSON.parse(p.slice(p.lastIndexOf("\n\n{") + 2)) as Record<string, string>
    )
  )
  return { plan, blocks, prompts, sent, tokens }
}

test("unchanged comments keep the locale's text, with no model call", async () => {
  const { plan, blocks, prompts, tokens } = await run(EN_A, EN_B, LOCALE)
  expect(prompts).toEqual([])
  expect(tokens).toEqual({ input: 0, output: 0 })
  expect(plan.commentPromptBytes).toBe(0)
  expect(blocks[0].content).toBe(
    [
      "// Mit dem Provider verbinden",
      "const provider = new ethers.BrowserProvider(window.ethereum)",
      "// Eine Nachricht signieren",
      'await signer.signMessage("hi")',
    ].join("\n")
  )
})

test("a changed comment is sent while its unchanged siblings are kept", async () => {
  const englishB = EN_B.replace(
    "// Sign a message",
    "// Sign a message with the signer"
  )
  const { plan, blocks, prompts, sent } = await run(EN_A, englishB, LOCALE)
  expect(sent).toEqual(["Sign a message with the signer"])
  // The estimate prices exactly the call that was made
  expect(plan.commentPromptBytes).toBe(Buffer.byteLength(prompts[0], "utf-8"))
  expect(blocks[0].content).toContain("// Mit dem Provider verbinden")
  expect(blocks[0].content).toContain("// T:Sign a message with the signer")
})

test("a comment translated two ways is sent, not guessed", async () => {
  const twice = (a: string, b: string) =>
    js(`// ${a}`, "connect()", `// ${b}`, "sign()")
  const englishA = section("Usage", "Connect a wallet.", twice("or", "or"))
  const locale = section(
    "Verwendung",
    "Verbinde eine Wallet.",
    twice("oder", "bzw.")
  )
  const englishB = englishA.replace("sign()", "signMessage()")
  expect(fenceCommentTranslations([[englishA, locale]]).has("or")).toBe(false)
  const { sent } = await run(englishA, englishB, locale)
  expect(sent).toEqual(["or", "or"])
})

test("a fence count mismatch pairs nothing", async () => {
  // The extra fence comes last, so the first fences would still line up
  const locale = LOCALE + "\n" + js("// extra", "x()") + "\n"
  expect(fenceCommentTranslations([[EN_A, locale]]).size).toBe(0)
  const { sent } = await run(EN_A, EN_B, locale)
  expect(sent).toEqual(["Connect to the provider", "Sign a message"])
})

test("a comment count mismatch pairs nothing in that fence", async () => {
  // An empty `//` is no comment, so the stripped code still matches
  const englishA = EN_A.replace(
    "// Sign a message\n",
    "// Sign a message\n//\n"
  )
  const locale = LOCALE.replace(
    "// Eine Nachricht signieren\n",
    "// Eine Nachricht signieren\n// Zusatz\n"
  )
  expect(fenceCommentTranslations([[englishA, locale]]).size).toBe(0)
  const englishB = englishA.replace(
    "new ethers.providers.Web3Provider(window.ethereum)",
    "new ethers.BrowserProvider(window.ethereum)"
  )
  const { sent } = await run(englishA, englishB, locale)
  expect(sent).toEqual(["Connect to the provider", "Sign a message"])
})

test("a fence in another language pairs nothing", () => {
  const locale = LOCALE.replace("```js", "```ts")
  expect(fenceCommentTranslations([[EN_A, locale]]).size).toBe(0)
})

test("a comment on another line pairs nothing", () => {
  const en = section("Usage", "Text.", js("// Check it", "", "go()"))
  const loc = section("Verwendung", "Text.", js("", "// Pruefen", "go()"))
  expect(fenceCommentTranslations([[en, loc]]).size).toBe(0)
})

test("a comment of another kind pairs nothing", () => {
  const en = section("Usage", "Text.", js("// Check it", "go()"))
  const loc = section("Verwendung", "Text.", js("/* Pruefen */", "go()"))
  expect(fenceCommentTranslations([[en, loc]]).size).toBe(0)
})

test("a multi-line comment of another line count pairs nothing", () => {
  const en = section("Usage", "Text.", js("/*", " Connect", " */", "go()"))
  const loc = section(
    "Verwendung",
    "Text.",
    js("/* Mit dem", " Provider verbinden", " */", "go()")
  )
  expect(fenceCommentTranslations([[en, loc]]).size).toBe(0)
})

test("an emptied locale comment is not reused", async () => {
  const en = section("Usage", "Text.", js("/*", " Note", " */", "go()"))
  const loc = section("Verwendung", "Text.", js("/*", "  ", " */", "go()"))
  expect(fenceCommentTranslations([[en, loc]]).size).toBe(0)
  const { sent } = await run(en, en.replace("go()", "run()"), loc)
  expect(sent).toEqual(["Note"])
})

test("a comment moved from another section reuses that section's text", async () => {
  const other = (heading: string, comment: string) =>
    `## ${heading} {#other}\n\nText.\n\n${js(`// ${comment}`, "balance()")}\n`
  const englishA = EN_A + "\n" + other("Other", "Check the balance")
  const locale = LOCALE + "\n" + other("Andere", "Guthaben pruefen")
  const englishB = englishA.replace(
    'await signer.signMessage("hi")',
    'await signer.signMessage("hi")\n// Check the balance\nbalance()'
  )
  const { blocks, sent } = await run(englishA, englishB, locale)
  expect(sent).toEqual([])
  expect(blocks[0].content).toContain("// Guthaben pruefen\nbalance()")
})

test("program output the locale kept English is reused", async () => {
  const out = (...comments: string[]) =>
    js("go()", ...comments.map((c) => `// ${c}`))
  const output = [
    "true",
    "undefined",
    "42n",
    "{ Promise: '0x71CB05EE1b1F506fF321Da3dac38f25c0c9ce6E1' }",
    "\"m/44'/60'/0'/0/0\"",
  ]
  const en = section("Usage", "Text.", out(...output))
  const loc = section("Verwendung", "Text.", out(...output))
  const { sent, prompts } = await run(en, en.replace("go()", "run()"), loc)
  expect(sent).toEqual([])
  expect(prompts).toEqual([])
})

const PROSE = [
  "or",
  "Sign a message",
  "Step 1: Connect",
  "TODO: implement",
  "Output:",
  "Usage:",
  "Done.",
  "Connect.",
  "(optional)",
  "- Connect",
  "Next, sign",
  "Use ERC20 tokens",
  "In PrivateERC20.sol",
]
const OUTPUT = [
  "true",
  "undefined",
  "True",
  "False",
  "None",
  "42n",
  "2337132817842795605n",
  "0x1da6847600b0ee25e9ad9a52abbd786dd2502fa4005dd5af9310b7cc7a3b25db",
  "{ Promise: '0x71CB05EE1b1F506fF321Da3dac38f25c0c9ce6E1' }",
  "'m/44'/60'/0'/0/0'",
  "'announce room limb pattern dry unit'",
]

for (const text of PROSE)
  test(`"${text}" reads as prose`, () => {
    expect(proseComment(text)).toBe(true)
  })

for (const text of OUTPUT)
  test(`"${text}" reads as program output`, () => {
    expect(proseComment(text)).toBe(false)
  })

test("Python literals kept English are reused", async () => {
  const en = section("Usage", "Text.", "```python\ngo()\n# True\n# None\n```")
  const { sent } = await run(en, en.replace("go()", "run()"), en)
  expect(sent).toEqual([])
})

test("translated program output is sent again, not reused", async () => {
  const fence = (out: string, note: string) =>
    js("go()", `// ${out}`, `// ${note}`)
  const en = section("Usage", "Text.", fence("true", "Check it"))
  const loc = section("Verwendung", "Text.", fence("kweli", "Pruefen"))
  expect([...fenceCommentTranslations([[en, loc]])]).toEqual([
    ["Check it", "Pruefen"],
  ])
  const { sent } = await run(en, en.replace("go()", "run()"), loc)
  expect(sent).toEqual(["true"])
})

test("a single English word the locale kept is sent", async () => {
  const en = section("Usage", "Text.", js("// or", "go()"))
  const { sent } = await run(en, en.replace("go()", "run()"), en)
  expect(sent).toEqual(["or"])
})

test("a locale comment that lost a number, hex or code span is sent", async () => {
  const comments = [
    ["Wait 12 seconds", "Ein paar Sekunden warten"],
    ["Send to 0xabc123", "An die Adresse senden"],
    ["Call `connect()` first", "Zuerst verbinden"],
    ["Wait 12 blocks", "12 Bloecke warten"],
  ]
  const fence = (i: 0 | 1) =>
    js(...comments.flatMap((c) => [`// ${c[i]}`, "go()"]))
  const en = section("Usage", "Text.", fence(0))
  const loc = section("Verwendung", "Text.", fence(1))
  expect([...fenceCommentTranslations([[en, loc]])]).toEqual([
    ["Wait 12 blocks", "12 Bloecke warten"],
  ])
  const { sent } = await run(en, en.replace(/go\(\)$/m, "run()"), loc)
  expect(sent).toEqual(comments.slice(0, 3).map((c) => c[0]))
})

test("a single-line comment is swapped at its own position", () => {
  const { blocks } = extractCodeFencesOnly(js('sign("Sign") // Sign'))
  applyBlockComments(collectBlockComments(blocks), { c0: "Signieren" })
  expect(blocks[0].content).toBe('sign("Sign") // Signieren')
})

test("a fence whose code differs from old English pairs nothing", () => {
  const locale = LOCALE.replace('signMessage("hi")', 'signMessage("hallo")')
  expect(fenceCommentTranslations([[EN_A, locale]]).size).toBe(0)
})

test("a comment the locale left English is still sent", async () => {
  const locale = LOCALE.replace(
    "// Eine Nachricht signieren",
    "// Sign a message"
  )
  const { blocks, sent } = await run(EN_A, EN_B, locale)
  expect(sent).toEqual(["Sign a message"])
  expect(blocks[0].content).toContain("// Mit dem Provider verbinden")
  expect(blocks[0].content).toContain("// T:Sign a message")
})

test("without old English every comment is sent, as before", async () => {
  const plan = planIncrementalBatches({
    filePath: "x.md",
    fileType: "markdown",
    locale: "de",
    languageName: "German",
    englishContent: EN_B,
    localeContent: LOCALE,
    sectionIds: ["usage"],
    glossaryTerms: new Map(),
  })!
  expect(plan.commentReuse.size).toBe(0)
  expect(plan.commentPromptBytes).toBeGreaterThan(0)
  expect(
    collectBlockComments([...plan.codeBlocks.values()].flat()).map(
      (f) => f.comment.text
    )
  ).toEqual(["Connect to the provider", "Sign a message"])
})
