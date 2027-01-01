"use client"

import dynamic from "next/dynamic"

// A failed chunk must not reach the error page, which would replace the article
export default dynamic(
  () => import("./slices").catch(() => ({ default: () => null })),
  { ssr: false }
)
