import assert from "node:assert/strict"
import test from "node:test"

import { check, productSites } from "./listing-research.mjs"

const quote = "A sufficiently long quote for source verification"
const evidence = { quote, source: "author", url: "example.org/docs" }
const criterion = {
  criterion: "Active team",
  weight: "must",
  status: "pass",
  ...evidence,
}
const fact = { fact: "An independently checkable statement", ...evidence }
const redacted = (row) =>
  JSON.stringify(row).replace('example.org/docs"}', "(example.org/redacted)")

test("redaction at a row boundary and at the end preserves unrelated evidence", async () => {
  const item = {
    criteria: `[${redacted(criterion)},${JSON.stringify(criterion)},${redacted({ ...criterion, status: "fail" })}`,
    facts: `[${redacted(fact)},${JSON.stringify(fact)}]`,
  }
  const urls = []
  const result = await check(item, async (url) => {
    urls.push(url)
    return { text: quote }
  })
  assert.deepEqual(urls, ["https://example.org/docs"])
  assert.deepEqual(
    result.criteria.map((c) => c.status),
    ["unknown", "pass", "unknown"]
  )
  assert.deepEqual(
    result.facts.map((f) => f.fact),
    [fact.fact]
  )
  assert.deepEqual(result.verification, {
    checked: 1,
    downgraded: 2,
    dropped: 1,
  })
  assert.deepEqual(productSites(item), ["example.org"])
})

test("other broken JSON still rejects required criteria and drops optional facts", async () => {
  const truncated = `[${JSON.stringify(criterion)}`
  await assert.rejects(check({ criteria: truncated }), SyntaxError)
  await assert.rejects(
    check({ criteria: `[${redacted(criterion)},{"criterion":` }),
    SyntaxError
  )
  const result = await check({
    criteria: [{ ...criterion, status: "unknown" }],
    facts: truncated,
  })
  assert.deepEqual(result.facts, [])
})

test("a redacted source never becomes a product site or a verified citation", async () => {
  const item = {
    criteria: `[${redacted({ ...criterion, source: "independent" })},${redacted(criterion)}`,
    facts: `[${redacted(fact)}`,
  }
  const result = await check(item, async () => assert.fail("unexpected fetch"))
  assert.deepEqual(productSites(item), [])
  assert.deepEqual(
    result.criteria.map((c) => c.note),
    ["no public source", "no public source"]
  )
  assert.deepEqual(result.facts, [])
})
