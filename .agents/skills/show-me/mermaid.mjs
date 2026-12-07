import { readFileSync } from "node:fs"
import { render } from "grok-mermaid"

const src = readFileSync(0, "utf8")
const art = render(src)
if (!art) {
  console.error("grok-mermaid: cannot draw this diagram")
  process.exit(1)
}
console.log(art.plain.join("\n"))
