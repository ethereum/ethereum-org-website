import type { CompletedQuizzes, QuizKey, UserStats } from "@/lib/types"

import { numberFormat, numberToPercent } from "@/lib/utils/numbers"
import { getTweetIntentUrl } from "@/lib/utils/url"

import allQuizzesData, { allQuizzesInOrder } from "@/data/quizzes"
import type {
  QuizStatsData,
  QuizStatsEntry,
} from "@/data-layer/fetchers/fetchQuizStats"

export const INITIAL_USER_STATS: UserStats = {
  score: 0,
  average: [],
  completed: {} as CompletedQuizzes,
}

const parseCompleted = (completed: unknown): unknown => {
  if (typeof completed !== "string") return completed
  try {
    return JSON.parse(completed)
  } catch {
    return undefined
  }
}

/**
 * Stored stats can come from an old version of the app, which kept `completed`
 * as a JSON string, or be damaged: keep the parts that are usable.
 */
export const normalizeUserStats = (stored: unknown): UserStats => {
  const { score, average, completed } = (stored ?? {}) as Record<
    keyof UserStats,
    unknown
  >
  return {
    score: Number.isFinite(score) ? (score as number) : 0,
    average: Array.isArray(average) ? average.filter(Number.isFinite) : [],
    completed: Object.fromEntries(
      Object.entries(parseCompleted(completed) ?? {}).filter(
        ([, result]) => Array.isArray(result) && Number.isFinite(result[1])
      )
    ) as CompletedQuizzes,
  }
}

export const getTotalQuizzesPoints = () =>
  Object.values(allQuizzesData)
    .map((quiz) => quiz.questions.length)
    .reduce((accumulator, currentValue) => {
      return accumulator + currentValue
    }, 0)

export const getNumberOfCompletedQuizzes = (quizzes: CompletedQuizzes) =>
  Object.values(quizzes)
    .map((v) => v[0])
    .filter((v) => v).length

export const getNextQuiz = (currentQuiz?: string) => {
  const nextQuiz = allQuizzesInOrder.find((quiz) => quiz.id === currentQuiz)

  return nextQuiz ? nextQuiz.next : undefined
}

const TWEET_HASHTAGS = ["ethereumquiz", "ethereum", "quiz"]

export const shareOnTwitter = (text: string): void => {
  window.open(getTweetIntentUrl(text, TWEET_HASHTAGS))
}

// These are averages over large samples; more precision than this is noise.
const PERCENT_OPTIONS: Intl.NumberFormatOptions = { maximumFractionDigits: 1 }

// Values arrive as 0-100, not 0-1.
const asPercent = (value: number, locale: string) =>
  numberToPercent(value / 100, locale, PERCENT_OPTIONS)

const mean = (values: number[]) =>
  values.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : 0

export const getFormattedUserAverageScore = (
  locale: string,
  valueSet: number[]
) => asPercent(mean(valueSet), locale)

/** How many quizzes carry the "popular" tag on the hub. */
const POPULAR_QUIZ_COUNT = 5

export type QuizStatsByQuiz = QuizStatsData["byQuiz"]

/** Ids of the most-taken quizzes. */
export const getPopularQuizIds = (byQuiz?: QuizStatsByQuiz | null): QuizKey[] =>
  // Keys are quiz ids, but a stale blob can name a quiz that has since been
  // removed, so filter before treating them as QuizKeys.
  (Object.entries(byQuiz || {}) as [QuizKey, QuizStatsEntry][])
    .filter(([id]) => id in allQuizzesData)
    .sort(([, a], [, b]) => b.timesTaken - a.timesTaken)
    .slice(0, POPULAR_QUIZ_COUNT)
    .map(([id]) => id)

/** Formatted per-quiz figures for a single row on the hub. */
export const getQuizStatValues = (
  locale: string,
  { averageScore, timesTaken }: QuizStatsEntry
) => ({
  averageScore: asPercent(averageScore, locale),
  timesTaken: numberFormat(locale, { style: "decimal" }).format(timesTaken),
})

/** Label/value rows for the community stats panel, in display order. */
export const getCommunityStatRows = (
  locale: string,
  { averageScore, questionsAnswered, retryRate }: QuizStatsData
) => [
  { labelId: "average-score", value: asPercent(averageScore, locale) },
  {
    labelId: "questions-answered",
    // Exact, since these come from a daily Matomo fetch: rounding made the old
    // hard-coded figures read as invented.
    value: numberFormat(locale, { style: "decimal" }).format(questionsAnswered),
  },
  { labelId: "retry", value: asPercent(retryRate, locale) },
]
