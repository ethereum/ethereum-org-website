"use client"

import { anonymousClient, siweClient } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"
import { passkeyClient } from "@better-auth/passkey/client"

import { fetchInTime, withTrailingSlash } from "@/lib/utils/api-path"

/** Same-origin `/api/auth`; the session is read in the browser so pages stay static */
export const authClient = createAuthClient({
  // Request the slash form directly, skipping the site's redirect to it
  fetchOptions: {
    customFetchImpl: (input, init) =>
      fetchInTime(
        typeof input === "string" || input instanceof URL
          ? withTrailingSlash(input.toString())
          : input,
        init,
        input.toString().includes("/get-session")
        // An `error` with status 0 for the caller, not a rejection
      ).catch(() => Response.error()),
  },
  plugins: [siweClient(), passkeyClient(), anonymousClient()],
})
