import * as fs from "fs"

import { fixLiteralEmphasis } from "./intl-sanitizer"

for (const file of process.argv.slice(2)) {
  const before = fs.readFileSync(file, "utf8").split("\n")
  const after = fixLiteralEmphasis(before.join("\n")).content.split("\n")
  before.forEach((line, i) => {
    if (line === after[i]) return
    process.exitCode = 1
    console.log(
      `::error file=${file},line=${i + 1}::Bold/italic markers render as literal text here. Run the intl sanitizer (fixLiteralEmphasis) on this file`
    )
  })
}
