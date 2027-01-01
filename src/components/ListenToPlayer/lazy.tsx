"use client"

import dynamic from "next/dynamic"
import { useLocale } from "next-intl"

import Loading from "./loading"

const LazyListenToPlayer = dynamic(() => import("./index"), {
  ssr: false,
  loading: Loading,
})

const ListenToPlayer = (props: { slug: string; className?: string }) =>
  // The player is English-only: elsewhere, skip its code and loading skeleton too
  useLocale() === "en" ? <LazyListenToPlayer {...props} /> : null

export default ListenToPlayer
