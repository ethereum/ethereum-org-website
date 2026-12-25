"use client"

import dynamic from "next/dynamic"

import Loading from "./loading"

// A failed download would otherwise replace the whole page with the error
// screen: keep the placeholder and try again once the connection is back
const load = (): Promise<typeof import(".")> =>
  import(".").catch((error) => {
    if (error?.name !== "ChunkLoadError") throw error
    return new Promise((resolve) =>
      window.addEventListener("online", () => resolve(load()), { once: true })
    )
  })

// Pages that link here prefetch this route's static JS, so the wallet
// libraries must only be reachable through this import
export default dynamic(load, { ssr: false, loading: Loading })
