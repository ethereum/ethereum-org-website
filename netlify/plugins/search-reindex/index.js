// Netlify build plugin: after a production deploy is live, queue an English
// search crawl (.github/workflows/typesense-index.yml) so search and Ask AI
// pick up new content without waiting for the weekly full crawl.

const SITE_URL = "https://ethereum.org"
const DISPATCH_URL =
  "https://api.github.com/repos/ethereum/ethereum-org-website/actions/workflows/typesense-index.yml/dispatches"
// Ask AI answers in English only; other locales stay on the weekly crawl.
const LOCALES = "en"
// The workflow runs from the default branch, like its weekly schedule.
const WORKFLOW_REF = "dev"
const TIMEOUT_MS = 30_000

module.exports = {
  async onSuccess({ utils }) {
    const { CONTEXT, URL, SEARCH_REINDEX_TOKEN } = process.env
    const log = (message) => console.log(`[search-reindex] ${message}`)

    if (CONTEXT !== "production") return log(`skipped (${CONTEXT})`)
    if (URL !== SITE_URL) return log(`skipped (site URL ${URL})`)

    // failPlugin flags the plugin in the deploy UI without failing the
    // (already live) deploy. It throws, so it's only called outside the try.
    let failure
    try {
      if (!SEARCH_REINDEX_TOKEN) {
        throw new Error("SEARCH_REINDEX_TOKEN is not set")
      }
      const response = await fetch(DISPATCH_URL, {
        method: "POST",
        headers: {
          accept: "application/vnd.github+json",
          authorization: `Bearer ${SEARCH_REINDEX_TOKEN}`,
          "content-type": "application/json",
          "x-github-api-version": "2022-11-28",
        },
        body: JSON.stringify({
          ref: WORKFLOW_REF,
          inputs: { locales: LOCALES },
        }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      })
      if (!response.ok) {
        const body = (await response.text()).slice(0, 200)
        throw new Error(`dispatch rejected: HTTP ${response.status} ${body}`)
      }
      utils.status.show({
        title: "Search reindex",
        summary: `Queued a search crawl for: ${LOCALES}`,
      })
    } catch (error) {
      failure = `Search reindex: ${error.message}`
    }
    if (failure) utils.build.failPlugin(failure)
  },
}
