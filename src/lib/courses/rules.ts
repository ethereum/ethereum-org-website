/**
 * Course rules shared by the browser and the server, which enforces them for
 * signed-in learners. Rationale: the courses skill's accounts reference.
 */

import type { LessonStep } from "@/data/courses"

export const XP_LESSON = 10
export const XP_PERFECT_BONUS = 5
export const XP_REPLAY = 5
export const XP_EXAM_PASS = 30

/** A lesson's XP: the first finish, plus a bonus when perfect; then a replay */
export const lessonXp = (firstTime: boolean, accuracy: number) =>
  firstTime ? XP_LESSON + (accuracy === 1 ? XP_PERFECT_BONUS : 0) : XP_REPLAY

/** Course Mastery's XP from its finished attempts: the pass, a replay for each other */
export const examXp = (finished: number, passed: boolean) =>
  passed ? XP_EXAM_PASS + (finished - 1) * XP_REPLAY : finished * XP_REPLAY

/** Shortest believable time per lesson step */
export const MIN_STEP_MS = 2000

/** How long a lesson's start token stays good: lessons take minutes, and
 * a completion after this saves to the browser only, unverified */
export const LESSON_TOKEN_TTL_MS = 24 * 60 * 60_000

/** Shortest believable time per Course Mastery save (see `answerSlot`) */
export const MIN_ANSWER_MS = 3000

/**
 * When the next Course Mastery save opens, and how long until then (0: now).
 * Every save, first or changed, uses up one slot, MIN_ANSWER_MS after the
 * `previous` one (the attempt's start for the first) and not after the time
 * that save arrived. So n saves always take n slots from the start, yet ones
 * held up by a lost connection catch up at once.
 */
export const answerSlot = (previous: Date, now = new Date()) => {
  const slot = new Date(previous.getTime() + MIN_ANSWER_MS)
  return { slot, waitMs: Math.max(0, slot.getTime() - now.getTime()) }
}

/** Course Mastery attempts per course per calendar day */
export const EXAM_ATTEMPTS_PER_DAY = 2

/**
 * How long a Course Mastery attempt stays open. Past it, an unfinished
 * attempt can't be answered, finished or resumed, and still counts for its
 * day, so attempts can't be stockpiled and graded later.
 */
export const EXAM_ATTEMPT_TTL_MS = 2 * 60 * 60_000

/** The same picks, in any order: equal as sets */
export const samePicks = (a: string[], b: string[]) => {
  const picked = new Set(a)
  const other = new Set(b)
  return picked.size === other.size && [...picked].every((id) => other.has(id))
}

/** An ungraded prediction step (see `ChoiceStep.predict`) */
export const isPrediction = (step: LessonStep) =>
  step.type === "choice" && !!step.predict

export const examAttemptExpired = (startedAt: Date, now = new Date()) =>
  now.getTime() - startedAt.getTime() >= EXAM_ATTEMPT_TTL_MS

/** The attempt to resume: the latest one still open, the same one every time */
export const resumableAttempt = <
  T extends { id: string; startedAt: Date; finishedAt: Date | null },
>(
  attempts: T[],
  now = new Date()
) =>
  attempts
    .filter(
      ({ startedAt, finishedAt }) =>
        !finishedAt && !examAttemptExpired(startedAt, now)
    )
    .sort(
      (a, b) =>
        b.startedAt.getTime() - a.startedAt.getTime() ||
        (a.id < b.id ? 1 : a.id > b.id ? -1 : 0)
    )[0]

/**
 * The daily limit counts the learner's own calendar day (the time zone their
 * browser last reported). Switching zones can't stack days: no more than
 * twice the limit in any 24 hours, the most an honest late-night and
 * early-morning learner can reach.
 */
export const EXAM_ATTEMPTS_PER_24H = EXAM_ATTEMPTS_PER_DAY * 2

const DAY_MS = 86_400_000

/**
 * Attempts left at `now` from when earlier ones started (any order), and
 * when the next one opens if none are
 */
export const examAttemptsLeft = (
  started: Date[],
  todayStart: Date,
  tomorrowStart: Date,
  now = new Date()
) => {
  const window = started
    .filter((at) => at.getTime() > now.getTime() - DAY_MS)
    .sort((a, b) => a.getTime() - b.getTime())
  const today = started.filter((at) => at >= todayStart).length
  const left = Math.max(
    0,
    Math.min(
      EXAM_ATTEMPTS_PER_DAY - today,
      EXAM_ATTEMPTS_PER_24H - window.length
    )
  )
  if (left) return { left, retryAt: undefined }
  const opens = [
    today >= EXAM_ATTEMPTS_PER_DAY ? tomorrowStart.getTime() : 0,
    window.length >= EXAM_ATTEMPTS_PER_24H
      ? window[window.length - EXAM_ATTEMPTS_PER_24H].getTime() + DAY_MS
      : 0,
  ]
  return { left, retryAt: new Date(Math.max(...opens)) }
}
