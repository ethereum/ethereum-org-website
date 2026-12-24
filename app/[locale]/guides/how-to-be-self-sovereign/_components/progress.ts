"use client"

import { useCallback, useMemo, useSyncExternalStore } from "react"

const KEY = "self-sovereign-progress"
const EVENT = "self-sovereign-progress"

const read = () => {
  try {
    return localStorage.getItem(KEY) ?? ""
  } catch {
    return ""
  }
}

const subscribe = (onChange: () => void) => {
  window.addEventListener("storage", onChange)
  window.addEventListener(EVENT, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(EVENT, onChange)
  }
}

export const useDone = () => {
  const raw = useSyncExternalStore(subscribe, read, () => "")
  const done = useMemo(() => new Set(raw ? raw.split(",") : []), [raw])

  const toggle = useCallback(
    (id: string) => {
      const next = new Set(done)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      try {
        localStorage.setItem(KEY, [...next].join(","))
      } catch {
        return
      }
      window.dispatchEvent(new Event(EVENT))
    },
    [done]
  )

  return { done, toggle }
}
