/**
 * Code fences and code spans that came back wrong in PR #19993
 * (known-patterns 116-118). Fixtures are cut from the English sources and from
 * the pipeline output of that PR (commit f42158a3e0).
 */

import { expect, test } from "@playwright/test"

// Side-effect import: config.ts throws on a missing GITHUB_API_TOKEN at import time.
import "./env-shim"

import { _testOnly } from "@/scripts/intl-pipeline/intl-sanitizer"
import {
  collectBlockComments,
  extractCodeBlocks,
  extractCodeFencesOnly,
  liftInlineCode,
  restoreCodeBlocksStrict,
  restoreInlineCode,
} from "@/scripts/intl-pipeline/lib/llm/code-block-extractor"
import {
  type ContentNode,
  normalizeContent,
} from "@/scripts/intl-pipeline/lib/llm/content-normalizer"
import { restoreNormalizedMarkdown } from "@/scripts/intl-pipeline/lib/llm/gemini"
import { verifyMarkdown } from "@/scripts/intl-pipeline/lib/verify-structure"

const { processMarkdownFile, restoreFenceCode } = _testOnly

const fence = (lang: string, body: string) => `\`\`\`${lang}\n${body}\n\`\`\``

/** Sanitize `translated` as a ru (or `locale`) copy of `english` */
const sanitize = (english: string, translated: string, locale = "ru") =>
  processMarkdownFile(
    `/repo/public/content/translations/${locale}/developers/tutorials/x/index.md`,
    translated,
    new Map([["public/content/developers/tutorials/x/index.md", english]])
  )

const fenceErrors = (english: string, translated: string) =>
  verifyMarkdown(english, translated, "x.md").filter((f) =>
    f.check.startsWith("code-fence")
  )

const commentLeaves = (md: string) => {
  const leaves: string[] = []
  const visit = (node: ContentNode) => {
    if (node.type === "code-comment") leaves.push(node.content)
    if ("children" in node && node.children) node.children.forEach(visit)
  }
  normalizeContent(md).tree.forEach(visit)
  return leaves
}

// secret-state fence 12: 11 fences per locale lost the first line's indent
const INDENTED =
  "        def hashMap(bool[${width+2}][${height+2}] map) -> field {"
const indentEn = `## Hash {#hash}\n\nThe hash.\n\n${fence("", INDENTED)}\n\nThis line starts a function.\n`
const indentTr = `## Hash {#hash}\n\nLe hash.\n\n${fence("", INDENTED.trimStart())}\n\nCette ligne commence une fonction.\n`

test.describe("first fence line keeps its indentation (known-patterns 117)", () => {
  test("incremental lift and restore keep it", () => {
    const section = `The hash.\n\n${fence("", INDENTED)}\n\nThis line starts a function.`
    const { prose, blocks } = extractCodeFencesOnly(section)
    expect(prose).not.toContain("def hashMap")
    expect(restoreCodeBlocksStrict(prose, blocks, "x")).toBe(section)
  })

  test("full-path normalize and restore keep it", () => {
    const { normalized, extractions } = normalizeContent(indentEn)
    expect(normalized).not.toContain("def hashMap")
    expect(
      restoreNormalizedMarkdown(normalized, extractions, normalized, indentEn)
    ).toContain(`\`\`\`\n${INDENTED}\n\`\`\``)
  })

  test("the sanitizer restores a first line that lost it", () => {
    expect(fenceErrors(indentEn, indentTr)).toHaveLength(1)
    const { content } = sanitize(indentEn, indentTr, "fr")
    expect(content).toContain(`\`\`\`\n${INDENTED}\n\`\`\``)
    expect(content).toContain("Cette ligne commence une fonction.")
    expect(fenceErrors(indentEn, content)).toEqual([])
  })
})

// ai-trading-agent fence 33: the untagged LLM prompt the code sends
const PROMPT_EN = `Given these quotes:
Asset: WETH/USDC
        2026-01-20T16:34 3016.21
        .
        .
        .
        2026-02-01T17:49 2299.10

Asset: WBTC/WETH
        2026-01-20T16:34 29.84
        .
        .
        .
        2026-02-01T17:50 33.46


What would you expect the value for WETH/USDC to be at time 2026-02-02T17:56?

Provide your answer as a single number rounded to two decimal places,
without any other text.`
const PROMPT_RU = `Учитывая эти котировки:
Актив: WETH/USDC
        2026-01-20T16:34 3016.21
        .
        .
        .
        2026-02-01T17:49 2299.10

Актив: WBTC/WETH
        2026-01-20T16:34 29.84
        .
        .
        .
        2026-02-01T17:50 33.46


Каким, по вашему мнению, будет значение WETH/USDC в момент времени 2026-02-02T17:56?

Предоставьте свой ответ в виде одного числа, округленного до двух знаков после запятой,
без какого-либо другого текста.`
const promptPage = (intro: string, body: string) =>
  `## Prompt {#prompt}\n\n${intro}\n\n${fence("", body)}\n`

test.describe("untagged fences are code (known-patterns 118)", () => {
  const english = promptPage("The output is a prompt:", PROMPT_EN)

  test("no path sends the prompt's lines to the model", () => {
    expect(collectBlockComments(extractCodeBlocks(english).blocks)).toEqual([])
    expect(commentLeaves(english)).toEqual([])
    expect(normalizeContent(english).normalized).not.toContain("Given these")
  })

  test("the sanitizer restores a translated prompt from English", () => {
    const translated = promptPage("Теперь выводом будет промпт:", PROMPT_RU)
    const { content } = sanitize(english, translated)
    expect(content).toContain(fence("", PROMPT_EN))
    expect(content).toContain("Теперь выводом будет промпт:")
  })

  test("...also when the translation merged two of its lines (bn, hi, mr)", () => {
    const merged = PROMPT_RU.replace("запятой,\nбез", "запятой, без")
    const { content } = sanitize(english, promptPage("Промпт:", merged))
    expect(content).toContain(fence("", PROMPT_EN))
    expect(fenceErrors(english, content)).toEqual([])
  })
})

// ko short-abi fence 21: a code line replaced by another fence's comment text
const TEST_JS = `const { expect } = require("chai");

describe("CalldataInterpreter", function () {
  it("Should let us use tokens", async function () {
    // Deploy the token
    const Token = await ethers.getContractFactory("OrisUselessToken")
    const token = await Token.deploy()`

test.describe("a swapped code line comes back (known-patterns 118)", () => {
  const english = `## test.js {#test-js}\n\nThe test.\n\n${fence("js", TEST_JS)}\n`
  const translated = `## test.js {#test-js}\n\n테스트입니다.\n\n${fence(
    "js",
    TEST_JS.replace(
      'describe("CalldataInterpreter", function () {',
      "contract CalldataInterpreter {"
    ).replace("// Deploy the token", "// 토큰을 배포합니다")
  )}\n`

  test("restores the code line, keeps the translated comment", () => {
    expect(fenceErrors(english, translated)).toHaveLength(1)
    const { content, issues } = sanitize(english, translated, "ko")
    expect(content).toContain('describe("CalldataInterpreter", function () {')
    expect(content).not.toContain("contract CalldataInterpreter {")
    expect(content).toContain("// 토큰을 배포합니다")
    expect(issues.join("\n")).toContain("drifted code line")
    expect(fenceErrors(english, content)).toEqual([])
  })

  test("fixes a whole fence or none of it, keeping translated comments", () => {
    // merkle-proofs (24 locales): NBSP indentation on code and comment lines
    const NBSP = "\u00a0"
    const zh = `## test.js {#test-js}\n\n测试。\n\n${fence(
      "js",
      TEST_JS.replace("// Deploy the token", "// 部署代币").replace(
        /^( {3}) /gm,
        `$1${NBSP}`
      )
    )}\n`
    expect(zh).toContain(NBSP)
    const { content } = sanitize(english, zh, "zh")
    expect(content).not.toContain(NBSP)
    expect(content).toContain("    // 部署代币")
    expect(fenceErrors(english, content)).toEqual([])
  })

  test("leaves a fence that does not line up with English alone", () => {
    // Same tag and length, but not the same code: a stale or reordered fence
    const other = TEST_JS.split("\n")
      .map((l) => (l.trim() ? `x${l}` : l))
      .join("\n")
    const misaligned = `## test.js {#test-js}\n\n테스트입니다.\n\n${fence("js", other)}\n`
    expect(sanitize(english, misaligned, "ko").content).toContain(other)
  })
})

// erc20-with-safety-rails: ETHGlossary notes pasted into the comment pass
const RAILS_EN = `    {
        // Burning sends tokens to address(0), do not block it
        if (to != address(0)) {
    // Transfer (assuming we have an allowance for it)
    // Only public to enable the test to work
    event AccountFrozen(address indexed _addr);
    }  // freezeAccount`
const RAILS_RU = `    {
        // сжигать (Verb form.) отправляет токен (A digital asset on Ethereum following a standard (ERC-20, ERC-721). NOT a physical coin or voucher.)ы на Адрес (A unique hexadecimal identifier (0x...) for an Ethereum account. NOT a physical location.)(0), не ставьте блок на это
        if (to != address(0)) {
    // Перевод (при условии, что у нас есть на это разрешение)
    // Открытая (public) только для работы теста
    event AccountFrozen(address indexed _addr);
    }  // заморозить Аккаунт (A digital identity on Ethereum with an address, balance, and optional code.)`

test("a comment that gained a glossary note gets its English back (known-patterns 116)", () => {
  const english = `## Rails {#rails}\n\nCode.\n\n${fence("solidity", RAILS_EN)}\n`
  const translated = `## Rails {#rails}\n\nКод.\n\n${fence("solidity", RAILS_RU)}\n`
  const { content } = sanitize(english, translated)
  expect(content).toContain(
    "        // Burning sends tokens to address(0), do not block it"
  )
  expect(content).toContain("    }  // freezeAccount")
  expect(content).not.toContain("NOT a physical")
  expect(content).not.toContain("A digital identity")
  // A parenthetical English has too, or a one-word gloss, stays translated
  expect(content).toContain(
    "    // Перевод (при условии, что у нас есть на это разрешение)"
  )
  expect(content).toContain("    // Открытая (public) только для работы теста")
})

test.describe("file names in link text stay code (known-patterns 118)", () => {
  const URL =
    "https://github.com/qbzzt/20220915-all-you-can-cache/blob/main/src/Cache.sol"
  const english = `## Cache {#cache}\n\nThe cache is implemented in [\`Cache.sol\`](${URL}). Let's go.\n`

  test("both paths lift a code span inside link text", () => {
    const { prose, spans } = liftInlineCode(english)
    expect(spans).toEqual(["`Cache.sol`"])
    expect(prose).toContain(`[<HTML-PLACEHOLDER-CODE-0 />](${URL})`)
    expect(restoreInlineCode(prose, spans)).toBe(english)
    expect(normalizeContent(english).normalized).not.toContain("Cache.sol`")
  })

  test("the sanitizer restores a translated one", () => {
    for (const [locale, wrong] of [
      ["sw", "Kache.sol"],
      ["tr", "Önbellek.sol"],
      ["uk", "Кеш.sol"],
    ]) {
      const translated = english
        .replace("`Cache.sol`", `\`${wrong}\``)
        .replace("The cache is implemented in", "X")
      const { content } = sanitize(english, translated, locale)
      expect(content).toContain(`[\`Cache.sol\`](${URL})`)
      expect(content).not.toContain(wrong)
    }
  })
})

test("a translated first-line block comment is no code drift (known-patterns 118)", () => {
  // short-abi fence 36, flagged in every locale
  const body = (comment: string) =>
    `   /* ${comment} */\n\n    function transferProxy(address from, address to, uint256 amount)\n        public virtual onlyProxy() returns (bool)\n    {`
  const english = `Text.\n\n${fence("solidity", body("Functions that allow the proxy to actually proxy for accounts"))}\n`
  const translated = `Texte.\n\n${fence("solidity", body("프록시가 실제로 계정을 대신하여 프록시 역할을 할 수 있도록 하는 함수"))}\n`
  expect(fenceErrors(english, translated)).toEqual([])
  // A changed code line still fails
  expect(
    fenceErrors(english, translated.replace("transferProxy", "transfer"))
  ).toHaveLength(1)
  // Code after an inline comment on the same line is still compared
  const inline = (code: string) =>
    `Text.\n\n${fence("js", `foo(/* keep */ ${code})`)}\n`
  expect(fenceErrors(inline("1"), inline("2"))).toHaveLength(1)
})

/** One fence in a page; `indent` prefixes the delimiters and every line */
const page = (lang: string, lines: string[], indent = "") =>
  `Intro.\n\n${indent}\`\`\`${lang}\n${lines.map((l) => indent + l).join("\n")}\n${indent}\`\`\`\n`

test.describe("restored code keeps the gap before a trailing comment", () => {
  const cases: Array<[string, string[], string[], string]> = [
    [
      "bash",
      ["npm install", "npm start", "npm test"],
      ["npm install", "npm stop   # inicia el servidor", "npm test"],
      "npm start   # inicia el servidor",
    ],
    [
      "bash",
      ["npm install", "npm start   # start the server", "npm test"],
      ["npm install", "npm stop# inicia el servidor", "npm test"],
      "npm start # inicia el servidor",
    ],
    [
      "yaml",
      ["host: localhost", "port: 8545 # RPC port", "debug: false"],
      ["host: localhost", "port: 8546 # puerto RPC", "debug: false"],
      "port: 8545 # puerto RPC",
    ],
    [
      "python",
      ["h = 2", "w = 4  # width", "print(w * h)"],
      ["h = 2", "w = 5  # ancho", "print(w * h)"],
      "w = 4  # ancho",
    ],
  ]
  for (const [lang, en, tr, want] of cases) {
    test(`${lang}: ${JSON.stringify(tr[1])}`, () => {
      const english = page(lang, en)
      const { content } = restoreFenceCode(page(lang, tr), english)
      expect(content.split("\n")).toContain(want)
      expect(fenceErrors(english, content)).toEqual([])
    })
  }

  test("a comment-only English line comes back whole over translated code", () => {
    const english = page("js", ["a()", "// Deploy the token", "b()"])
    const { content } = restoreFenceCode(
      page("js", ["a()", "x = 1 // Despliega el token", "b()"]),
      english
    )
    expect(content).toBe(english)
  })
})

test("a fence at another indent level is left alone", () => {
  const en = ["a()", "b()", "c()"]
  const english = page("js", en, "   ")
  const moved = page("js", ["a()", "x()", "c()"])
  expect(restoreFenceCode(moved, english)).toEqual({
    content: moved,
    fixCount: 0,
  })
})

test.describe("pasted-note detection (known-patterns 116)", () => {
  const restored = (en: string, tr: string) => {
    const english = page("js", ["a()", `// ${en}`, "b()"])
    return restoreFenceCode(page("js", ["a()", `// ${tr}`, "b()"]), english)
      .content
  }

  test("translated asides and short English glosses stay", () => {
    for (const [en, tr] of [
      [
        "Do the work later",
        "Faites le travail plus tard (on ne le fait pas ici)",
      ],
      ["Note this", "Uwaga (to jest wazne.)"],
      ["Check the balance", "残高を確認する (check the user balance)"],
      ["Only public to enable the test to work", "テストのためだけ (public)"],
    ]) {
      expect(restored(en, tr)).toContain(tr)
    }
  })

  test("the corpus notes and the known-patterns examples are caught", () => {
    for (const [en, tr] of [
      // id run-node-raspberry-pi (x2), ja secret-state, ja token-integration-checklist
      [
        "import the validator keys",
        "impor kunci validator (Software entity (node) that validates blocks in proof-of-stake. Sometimes refers to the human operator. NOT the same as 'miner' (PoW).)",
      ],
      [
        "Dig and return a zero knowledge proof of the result",
        "掘って、結果のゼロ知識証明 (Cryptographic proof that something is true without revealing the underlying data.)を返す",
      ],
      [
        "requires configuration, and use of Echidna",
        "設定とEchidnaの使用をリクワイア (Code contexts must retain 'require' as it is a Solidity keyword.)する",
      ],
      // known-patterns 116
      [
        "When accounts are frozen or unfrozen",
        "Когда Аккаунт (A digital identity on Ethereum with an address, balance, and optional code.)ы заморожены",
      ],
      [
        "Burning sends tokens to address(0)",
        "сжигание отправляет токены на Адрес (A unique hexadecimal identifier (0x...) for an Ethereum account. NOT a physical location.)(0)",
      ],
      [
        "https://vite.dev/config/",
        "https://Vite (Developer tool or library; kept Latin in technical contexts.).dev/config/",
      ],
    ]) {
      expect(restored(en, tr)).toContain(`// ${en}`)
    }
  })
})
