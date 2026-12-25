/**
 * Integration tests for the sanitizer entry points.
 * Tests processMarkdownFile and processJsonFile end-to-end.
 */

import { expect, test } from "@playwright/test"

import { _testOnly } from "@/scripts/intl-pipeline/intl-sanitizer"

const { processMarkdownFile, processJsonFile } = _testOnly

test.describe("Integration Tests", () => {
  test.describe("processMarkdownFile", () => {
    test("fixes multiple issues in a single pass", () => {
      const content = [
        "---",
        "title: Test",
        "---",
        "",
        "## Heading? Heading? {#heading}",
        "",
        "See [link] (https://example.com) for more.",
        "",
        "\\*\\*bold\\*\\* text here",
        "",
        "Use <<guillemets>> for quoting",
      ].join("\n")

      // Use a path without /translations/ to skip English-comparison fixes
      const result = processMarkdownFile("/tmp/test.md", content)

      expect(result.fixed).toBe(true)
      // Duplicated heading fixed
      expect(result.content).toContain("## Heading? {#heading}")
      expect(result.content).not.toContain("Heading? Heading?")
      // Broken link fixed
      expect(result.content).toContain("[link](https://example.com)")
      // Escaped bold fixed
      expect(result.content).toContain("**bold**")
      // Guillemets fixed
      expect(result.content).toContain("\u00AB")
      expect(result.content).toContain("\u00BB")
    })

    test("keeps quotation marks inside a JSX attribute value intact", () => {
      // ai-resilience/index.md line 104: fr shipped `title="\u00AB post-IA >`
      // plus a newline, zh failed the MDX gate (runs 48563732016, 48694993013)
      const tail =
        ' eventCategory="/roadmap/security/ai-resilience" eventName="clicked does post-AI mean safe from any future AI?">\n\nBody.\n\n</ExpandableCard>'
      for (const title of [
        "\u00AB post-IA \u00BB signifie-t-il qu'Ethereum est \u00E0 l'abri de toute IA future ?",
        "\u201C\u540EAI\u201D\u662F\u5426\u610F\u5473\u7740\u4EE5\u592A\u574A\u53EF\u4EE5\u514D\u53D7\u672A\u6765\u4EFB\u4F55AI\u7684\u5A01\u80C1\uFF1F",
      ]) {
        const content = `<ExpandableCard title="${title}"${tail}`
        expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
          content
        )
      }
    })

    test("repairs a tag with both smart and escaped attribute quotes", () => {
      const content =
        '<ButtonLink href=\u201C/x/\u201D variant=\\"outline\\">Go</ButtonLink>\n'
      expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
        '<ButtonLink href="/x/" variant="outline">Go</ButtonLink>\n'
      )
    })

    test("repairs smart quotes and guillemets together on one tag", () => {
      const content =
        "<span dir=\u201Cltr\u201D\u00BBEthereum\u00AB/span\u00BB\n"
      expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
        '<span dir="ltr">Ethereum</span>\n'
      )
    })

    test("repairs ASCII-opened values that close on a smart quote", () => {
      const cases: [string, string][] = [
        [
          '<Card title="Hello\u201D description="World" />\n',
          '<Card title="Hello" description="World" />\n',
        ],
        [
          '\u0646\u0635 <span dir="ltr\u201D>ERC-20</span> \u0646\u0635\n',
          '\u0646\u0635 <span dir="ltr">ERC-20</span> \u0646\u0635\n',
        ],
        [
          '<Card title="Hello\u201D />\n\n\u00ABspan dir="ltr"\u00BBERC\u00AB/span\u00BB\n',
          '<Card title="Hello" />\n\n<span dir="ltr">ERC</span>\n',
        ],
        [
          '\u0646\u0635 <span dir="ltr\u201D\u00BBEthereum\u00AB/span\u00BB \u0646\u0635\n',
          '\u0646\u0635 <span dir="ltr">Ethereum</span> \u0646\u0635\n',
        ],
      ]
      for (const [content, expected] of cases) {
        expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
          expected
        )
      }
    })

    test("repairs mixed-quote span damage when more markup follows on the line", () => {
      const cases: [string, string][] = [
        [
          '\u0645\u062A\u0646 <span dir="ltr\u201D\u00BBA\u00AB/span\u00BB \u0627\u0648\u0631 <span dir="ltr">B</span> \u0645\u062A\u0646\n',
          '\u0645\u062A\u0646 <span dir="ltr">A</span> \u0627\u0648\u0631 <span dir="ltr">B</span> \u0645\u062A\u0646\n',
        ],
        [
          '\u0646\u0635 <span dir="ltr\u201D\u00BBA\u00AB/span\u00BB \u0648 <span dir="ltr\u201D\u00BBB\u00AB/span\u00BB \u0646\u0635\n',
          '\u0646\u0635 <span dir="ltr">A</span> \u0648 <span dir="ltr">B</span> \u0646\u0635\n',
        ],
      ]
      for (const [content, expected] of cases) {
        expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
          expected
        )
      }
    })

    test("keeps nested quotes before a guillemet inside a smart-delimited value", () => {
      const body = "\n\nBody\n\n</ExpandableCard>\n"
      const tail = ' eventCategory="/x">' + body
      const cases: [string, string][] = [
        [
          "<ExpandableCard title=\u201C\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u044D\u0442\u043E\u201D eventCategory=\u201C/x\u201D>",
          '<ExpandableCard title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u044D\u0442\u043E"',
        ],
        [
          "<ExpandableCard title=\u201C\u00AB\u041F\u0440\u043E\u0454\u043A\u0442 \u201EX\u201C\u00BB \u0446\u0435\u201D eventCategory=\u201C/x\u201D>",
          '<ExpandableCard title="\u00AB\u041F\u0440\u043E\u0454\u043A\u0442 \u201EX\u201C\u00BB \u0446\u0435"',
        ],
        [
          "<ExpandableCard title=\u201C\u00AB le \u201Cmerge\u201D \u00BB est\u201D eventCategory=\u201C/x\u201D>",
          '<ExpandableCard title="\u00AB le \u201Cmerge\u201D \u00BB est"',
        ],
        [
          "<ExpandableCard title=\u201C\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u00AB\u043F\u043E\u0441\u0442-\u201C\u0418\u0418\u201D\u00BB\u201D eventCategory=\u201C/x\u201D>",
          '<ExpandableCard title="\u0427\u0442\u043E \u0442\u0430\u043A\u043E\u0435 \u00AB\u043F\u043E\u0441\u0442-\u201C\u0418\u0418\u201D\u00BB"',
        ],
        [
          '<ExpandableCard title=\u201C\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u044D\u0442\u043E" eventCategory=\u201C/x">',
          '<ExpandableCard title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u044D\u0442\u043E"',
        ],
      ]
      for (const [tag, expected] of cases) {
        expect(processMarkdownFile("/tmp/test.md", tag + body).content).toBe(
          expected + tail
        )
      }
    })

    test("leaves valid nesting followed by a second guillemet pair unchanged", () => {
      for (const content of [
        '<Card title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201EX\u201C\u00BB \u0438 \u00AB\u041C\u0435\u0440\u0436\u00BB" href="/x" />\n',
        '<Card title="\u00AB\u041F\u0440\u043E\u0454\u043A\u0442 \u201CX\u201D\u00BB \u0442\u0430 \u00AB\u041C\u0435\u0440\u0436\u00BB" href="/x" />\n',
        '<Card title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201EX\u201C\u00BB \u0438 \u00AB\u041C\u0435\u0440\u0436\u00BB \u0442\u043E\u0436\u0435" href="/x" />\n',
        '<Card title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u0438 \u00AB\u041C\u0435\u0440\u0436\u00BB"\n  href="/x" />\n',
        '<ExpandableCard\n  title="\u00AB\u041F\u0440\u043E\u0435\u043A\u0442 \u201CX\u201D\u00BB \u0438 \u00AB\u041C\u0435\u0440\u0436\u00BB"\n>\n\nBody\n\n</ExpandableCard>\n',
      ]) {
        expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
          content
        )
      }
    })

    test("repairs mixed-quote span damage in a blockquote line ending in a quote", () => {
      const content =
        '> \u0639\u0646\u062F <span dir="ltr\u201D\u00BB1.4\u00AB/span\u00BB \u0628\u064A\u0632\u0648 \u0644\u0644\u062F\u0648\u0644\u0627\u0631."\n> \n> \u2014 *\u0643\u062A\u0627\u0628*\n'
      expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
        '> \u0639\u0646\u062F <span dir="ltr">1.4</span> \u0628\u064A\u0632\u0648 \u0644\u0644\u062F\u0648\u0644\u0627\u0631."\n> \n> \u2014 *\u0643\u062A\u0627\u0628*\n'
      )
    })

    test("a stray quote does not let the line-break fix reach a later tag", () => {
      const tail =
        '\n\nPara one.\n\n<ExpandableCard title="A > B" eventName="x">\n\nBody\n\n</ExpandableCard>\n'
      const content = `<Alert title="Hello\u201D>content\n</Alert>${tail}`
      expect(processMarkdownFile("/tmp/test.md", content).content).toBe(
        `<Alert title="Hello">\ncontent\n</Alert>${tail}`
      )
    })

    test("standalone fixes applied when path has no translations segment", () => {
      const content = "Some EHT content with \\*\\*bold\\*\\*"
      const result = processMarkdownFile("/tmp/test.md", content)

      expect(result.content).toContain("ETH")
      expect(result.content).toContain("**bold**")
      // Should note that translations segment is missing
      expect(
        result.issues.some((i) => i.includes("No translations segment"))
      ).toBe(true)
    })
  })

  test.describe("processMarkdownFile against English", () => {
    const run = (locale: string, english: string, translated: string) =>
      processMarkdownFile(
        `public/content/translations/${locale}/x/index.md`,
        translated,
        new Map([["public/content/x/index.md", english]])
      ).content
    const ltr = (s: string) => `<span dir="ltr">${s}</span>`

    test("wraps whole values only for RTL locales", () => {
      for (const [input, expected] of [
        ["ب 1,000 USDC", "ب 1,000 USDC"],
        ["ب $1,000 USDC", `ب ${ltr("$1,000")} USDC`],
        ["في 2023 ETHGlobal", "في 2023 ETHGlobal"],
        ["ب 50 MBit/s", "ب 50 MBit/s"],
        [`${ltr("100")} USDC`, `${ltr("100")} USDC`],
        [`${ltr("100")} USD`, ltr("100 USD")],
        [`${ltr("2023")}\n\nETH هنا`, `${ltr("2023")}\n\nETH هنا`],
        ["6. USD هنا", "6. USD هنا"],
        ["شبكات L2s هنا", "شبكات L2s هنا"],
        ["رموز ERC-20s هنا", "رموز ERC-20s هنا"],
        ["ب 2-3TB هنا", `ب ${ltr("2-3TB")} هنا`],
        ["إصدار 5.x هنا", `إصدار ${ltr("5.x")} هنا`],
        ["ب $83,656,418 هنا", `ب ${ltr("$83,656,418")} هنا`],
        ["ب 10,000,000,000 ETH", `ب ${ltr("10,000,000,000 ETH")}`],
        ["ب 1,000,000 WEI", "ب 1,000,000 WEI"],
        ["ب 1,000.50 هنا", `ب ${ltr("1,000.50")} هنا`],
      ]) {
        for (const locale of ["ar", "ur"])
          expect(run(locale, "Text", input)).toBe(expected)
      }
    })

    test("gives repeated headings their own ids", () => {
      expect(
        run("es", "## A {#one}\n\nx\n\n## A {#two}", "## B\n\nx\n\n## B")
      ).toBe("## B {#one}\n\nx\n\n## B {#two}")
    })

    test("repairs every line with a broken code span", () => {
      const english = "Use `<Foo a>` now\n\nUse `<Bar b>` now"
      expect(run("es", english, "Usa `<Foo a> ya\n\nUsa `<Bar b> ya")).toBe(
        "Usa `<Foo a>` ya\n\nUsa `<Bar b>` ya"
      )
      expect(run("es", english, "Usa `<Foo` a>` ya\n\nUsa `<Bar` b>` ya")).toBe(
        "Usa `<Foo a>` ya\n\nUsa `<Bar b>` ya"
      )
    })

    test("keeps dollar amounts when it rewrites frontmatter", () => {
      const fm = (tag: string, text: string) =>
        `---\ntitle: T\ndescription: ${text}\ntags: ["${tag}"]\nlang: es\n---\n\nx`
      expect(
        run("es", fm("solidity", "Raises $17M"), fm("solidez", "Recauda $17M"))
      ).toBe(fm("Solidity", "Recauda $17M"))
      expect(
        run("es", fm("a", "Assets (RWA) $17M"), fm("a", "Activos () $17M"))
      ).toBe(fm("a", "Activos (RWA) $17M"))
    })

    test("quotes a frontmatter value that opens with a quoted word", () => {
      const fm = (title: string) => `---\ntitle: ${title}\nlang: de\n---\n\nx`
      for (const [title, expected] of [
        ['"A" gegen "ü"', '"\\"A\\" gegen \\"ü\\""'],
        ['"A" gegen "B"', '"\\"A\\" gegen \\"B\\""'],
        ['"Der \\"A\\" Text"', '"Der \\"A\\" Text"'],
        ["'L''été'", "'L''été'"],
        ["'the users' keys'", "'the users' keys'"],
      ]) {
        expect(run("de", fm("T"), fm(title))).toBe(fm(expected))
      }
    })

    test("pairs numbered placeholders from left to right", () => {
      const english = "<strong>a</strong> b <strong>c</strong>"
      expect(run("es", english, "<0>a</0> b <0>c</0>")).toBe(english)
      expect(run("es", english, "</0>a<0> b </0>c<0>")).toBe(english)
    })

    test("leaves an HTML link alone when no markdown link is missing", () => {
      const english = 'See [a](/wallets/) `x` <a href="/wallets/">b</a>.'
      const translated = 'Ver [a](/wallets/) `x` <a href="/wallets/">b</a>.'
      expect(run("es", english, translated)).toBe(translated)
      // One markdown link lost: the attribute is still not the place to fix
      const lost = 'Ver a `x` <a href="/wallets/">b</a>.'
      expect(run("es", english, lost)).toBe(lost)
    })

    test("removes only the stray closing tag", () => {
      for (const [input, expected] of [
        ["a</em> b <em>c\nd</em> e", "a b <em>c\nd</em> e"],
        ["Usa `</em>` para cerrar</em> eso", "Usa `</em>` para cerrar eso"],
        ["- a\n    - foo</em> bar... baz", "- a\n    - foo bar... baz"],
        ["uno </em> dos", "uno dos"],
      ]) {
        expect(run("es", "Text", input)).toBe(expected)
      }
    })

    test("does not escape code in an indented fence", () => {
      const code = "1. x\n\n    ```js\n    if (a <5) return <></>\n    ```"
      expect(run("es", code, code)).toBe(code)
    })

    test("leaves correct exponents, footnotes and bold labels alone", () => {
      for (const text of [
        "2<sup>256</sup> y 2<sup>56</sup>",
        "x<sup>[1](#a), [2](#b)</sup>",
        "**Rango:** de 0 a 2\\*\\*256 - 1.",
      ]) {
        expect(run("es", text, text)).toBe(text)
      }
    })

    test("joins a split link but not code or a bracketed note", () => {
      const text = "Vea `a[i] (x)`, `a[i] (/x)` y [1] (nota)."
      expect(run("es", text, text)).toBe(text)
      expect(run("es", "[a](/b/)", "[a] (/b/)")).toBe("[a](/b/)")
    })
  })

  test.describe("processJsonFile", () => {
    test("escapes an apostrophe that would swallow an ICU tag", () => {
      const content = '{"key": "l\'<strong>NFT</strong>"}'
      const result = processJsonFile("/tmp/test.json", content)
      expect(result.content).toBe('{"key": "l\'\'<strong>NFT</strong>"}')
    })

    test("removes BOM", () => {
      const content = '\uFEFF{"key": "value"}'
      const result = processJsonFile("/tmp/test.json", content)
      expect(result.fixed).toBe(true)
      expect(result.content).toBe('{"key": "value"}')
    })

    test("removes BOM and validates JSON", () => {
      const content = '\uFEFF{"key": "value", "num": 42}'
      const result = processJsonFile("/tmp/test.json", content)
      expect(result.fixed).toBe(true)
      expect(result.content).toBe('{"key": "value", "num": 42}')
      expect(result.content).not.toContain("\uFEFF")
      expect(result.issues).toHaveLength(0)
    })

    test("reports JSON parse errors", () => {
      const content = '{"key": broken}'
      const result = processJsonFile("/tmp/test.json", content)
      expect(result.issues.some((i) => i.includes("JSON parse error"))).toBe(
        true
      )
    })

    test("leaves valid JSON unchanged", () => {
      const content = '{"key": "value"}'
      const result = processJsonFile("/tmp/test.json", content)
      expect(result.fixed).toBe(false)
      expect(result.content).toBe(content)
    })
  })

  test.describe("escaped backtick handling", () => {
    test("preserves backslash inside inline code backticks", () => {
      const content = [
        "---",
        "title: Test",
        "---",
        "",
        "Note that backslashes `\\` in examples are for formatting.",
      ].join("\n")

      const result = processMarkdownFile("/tmp/test.md", content)
      // The backslash inside `\` must be preserved
      expect(result.content).toContain("`\\`")
    })

    test("still unescapes backslash-escaped backticks outside inline code", () => {
      const content = [
        "---",
        "title: Test",
        "---",
        "",
        "Some text with a stray \\` character.",
      ].join("\n")

      const result = processMarkdownFile("/tmp/test.md", content)
      // \` in prose (not inside code spans) should become `
      expect(result.content).toContain("Some text with a stray ` character.")
    })
  })
})
