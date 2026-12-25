import { expect, test } from "@playwright/test"

import { stripMarkdown } from "@/lib/utils/md"

const cases: Array<[name: string, input: string, expected: string]> = [
  [
    "keeps underscores inside names",
    "failed eth_estimateGas and `eth_sendTransaction` calls",
    "failed eth_estimateGas and eth_sendTransaction calls",
  ],
  ["keeps double underscores inside names", "a__b and c__d", "a__b and c__d"],
  [
    "removes underscore emphasis at word edges",
    "_one_, (__two__) and _snake_case_",
    "one, (two) and snake_case",
  ],
  ["removes asterisk emphasis", "**bold** and *italic*", "bold and italic"],
  ["removes images", "![Logo](https://x.org/y.png) A wallet", "A wallet"],
  ["removes linked images", "[![Logo](./y.png)](https://x.org) Docs", "Docs"],
  ["keeps link text", "See [the docs](https://x.org)", "See the docs"],
]

for (const [name, input, expected] of cases) {
  test(`stripMarkdown ${name}`, () => {
    expect(stripMarkdown(input)).toBe(expected)
  })
}
