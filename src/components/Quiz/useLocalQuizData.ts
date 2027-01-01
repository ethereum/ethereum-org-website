import { type SetStateAction, useCallback, useMemo } from "react"

import type { UserStats } from "@/lib/types"

import { USER_STATS_KEY } from "@/lib/constants"

import { INITIAL_USER_STATS, normalizeUserStats } from "./utils"

import { useLocalStorage } from "@/hooks/useLocalStorage"

export const useLocalQuizData = () => {
  const [stored, setStored] = useLocalStorage<unknown>(
    USER_STATS_KEY,
    INITIAL_USER_STATS
  )

  const userStats = useMemo(() => normalizeUserStats(stored), [stored])

  const updateUserStats = useCallback(
    (value: SetStateAction<UserStats>) =>
      setStored((prev: unknown) =>
        value instanceof Function ? value(normalizeUserStats(prev)) : value
      ),
    [setStored]
  )

  return [userStats, updateUserStats] as const
}
