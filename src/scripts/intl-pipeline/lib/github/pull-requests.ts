// GitHub pull request operations

import { config, gitHubBearerHeaders } from "../../config"
import { fetchWithRetry } from "../utils/fetch"

export const postPullRequest = async (
  head: string,
  base: string,
  title: string,
  body: string
) => {
  const url = new URL(
    `https://api.github.com/repos/${config.ghOrganization}/${config.ghRepo}/pulls`
  )

  const res = await fetchWithRetry(url.toString(), {
    method: "POST",
    headers: {
      ...gitHubBearerHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, head, base, body }),
  })

  if (!res.ok) {
    console.warn("Res not OK")
    const body = await res.text().catch(() => "")
    throw new Error(`postPullRequest failed (${res.status}): ${body}`)
  }

  const json = await res.json()
  return json
}

/**
 * Find an open PR for a given head -> base branch pair.
 * Returns the PR object if found, null if there is none. Throws on an API error.
 */
export const findOpenPR = async (
  head: string,
  base: string = config.baseBranch
): Promise<{ number: number; html_url: string; body: string } | null> => {
  const fullHead = `${config.ghOrganization}:${head}`
  const url = `https://api.github.com/repos/${config.ghOrganization}/${config.ghRepo}/pulls?state=open&head=${encodeURIComponent(fullHead)}&base=${encodeURIComponent(base)}`

  const res = await fetchWithRetry(url, {
    method: "GET",
    headers: gitHubBearerHeaders,
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(`Failed to look up open PRs (${res.status}): ${text}`)
  }

  const prs = (await res.json()) as Array<{
    number: number
    html_url: string
    body: string
  }>
  return prs.length > 0 ? prs[0] : null
}

/**
 * Update the body of an existing PR.
 */
export const updatePRBody = async (
  prNumber: number,
  body: string
): Promise<void> => {
  const url = `https://api.github.com/repos/${config.ghOrganization}/${config.ghRepo}/pulls/${prNumber}`

  const res = await fetchWithRetry(url, {
    method: "PATCH",
    headers: {
      ...gitHubBearerHeaders,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ body }),
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    throw new Error(
      `Failed to update PR #${prNumber} body (${res.status}): ${text}`
    )
  }
}
