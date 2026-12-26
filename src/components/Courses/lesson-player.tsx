"use client"

import { useCallback, useContext, useEffect, useRef, useState } from "react"
import { CheckCheck, CheckCircle2, Lightbulb, XCircle } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useLocale, useTranslations } from "next-intl"

import type { Lang } from "@/lib/types"

import { Button } from "@/components/ui/buttons/Button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog-modal"
import { Progress } from "@/components/ui/progress"

import { cn } from "@/lib/utils/cn"
import { getDirection } from "@/lib/utils/direction"
import { numberFormat } from "@/lib/utils/numbers"

import type { Lesson, LessonStep, PageLink } from "@/data/courses"

import { MAIN_CONTENT_ID } from "@/lib/constants"

import ChoiceStep, {
  choiceFeedbackKey,
  isChoiceCorrect,
} from "./steps/choice-step"
import ConceptStep from "./steps/concept-step"
import FillStep, { isFillComplete, isFillCorrect } from "./steps/fill-step"
import InteractiveStep, { isGradedWidget } from "./steps/interactive-step"
import MatchStep, { isMatchComplete, isMatchCorrect } from "./steps/match-step"
import OrderStep, { isOrderComplete, isOrderCorrect } from "./steps/order-step"
import type { StepStatus } from "./steps/types"
import type { WidgetAnswer } from "./widgets/types"
import { useLessonSession } from "./account-sync"
import { toPercent, trackCourseEvent } from "./analytics"
import ExamComplete from "./exam-complete"
import type { ExamFinish, ExamSession } from "./exam-session"
import ExitLessonButton from "./exit-lesson-button"
import LessonComplete from "./lesson-complete"
import ReportProblemButton from "./report-problem-button"
import {
  chunkyButton,
  chunkyButtonSecondary,
  courseText,
  lessonThemeStyle,
} from "./theme"
import {
  type ExamReward,
  type LessonReward,
  useCourseProgress,
} from "./useCourseProgress"

import { FeedbackWidgetContext } from "@/contexts/FeedbackWidgetContext"
import {
  courseHref,
  EXAM_PASS_MARK,
  examHref,
  lessonHref,
  stepKey,
} from "@/lib/courses/constants"
import { isPrediction, MIN_ANSWER_MS, samePicks } from "@/lib/courses/rules"
import { newAttemptSeed } from "@/lib/courses/shuffle"

/** A max-w-3xl content column, plus page padding */
const lessonColumn =
  "mx-auto max-w-[calc(var(--container-3xl)+var(--spacing-page-2x))] px-page"

interface LessonPlayerProps {
  courseId: string
  /** The steps to play; a course check passes its questions as a lesson */
  lesson: Pick<Lesson, "id" | "steps">
  /** Lesson only: ethereum.org page offered on the completion screen */
  learnMore?: PageLink
  /** Course check only: page backing each question, by question id */
  sources?: Record<string, PageLink>
  nextLessonId?: string
  /**
   * Course Mastery: one attempt per question, graded by the server through
   * `examSession` (the right options never reach the browser before a pass).
   * `lesson.id` is `EXAM_ID`; steps arrive in the server's order.
   */
  exam?: boolean
  examSession?: ExamSession
  /** Exam only: where Continue goes after a pass */
  nextCourseId?: string
  /** Last lesson of a course with a check: completion points to it */
  examAfter?: boolean
  /** Course Mastery: the attempt's id, so a resumed attempt keeps its order */
  shuffleSeed?: string
}

/** Answer per step type: picks, placed order, widget done, or puzzle answer */
type StepValue = string[] | boolean | WidgetAnswer

const isWidgetAnswer = (value: StepValue | undefined): value is WidgetAnswer =>
  typeof value === "object" && !Array.isArray(value)

/** Steps with a right answer: the one check for accuracy, XP, combo and history */
const isGraded = (step: LessonStep) =>
  step.type === "interactive"
    ? isGradedWidget(step.widget)
    : step.type !== "concept" && !isPrediction(step)

/** Steps answered with Check: graded ones, plus predictions (any pick passes) */
const isChecked = (step: LessonStep) => isGraded(step) || isPrediction(step)

const isReady = (step: LessonStep, value: StepValue | undefined) => {
  switch (step.type) {
    case "concept":
      return true
    case "choice":
      return Array.isArray(value) && value.length > 0
    case "order":
      return Array.isArray(value) && isOrderComplete(step, value)
    case "match":
      return Array.isArray(value) && isMatchComplete(step, value)
    case "fill":
      return Array.isArray(value) && isFillComplete(step, value)
    case "interactive":
      return value === true || isWidgetAnswer(value)
  }
}

const grade = (step: LessonStep, value: StepValue | undefined) => {
  switch (step.type) {
    case "concept":
      return true
    case "interactive":
      return isWidgetAnswer(value) ? value.correct : value === true
    case "choice":
      return isChoiceCorrect(step, value as string[])
    case "order":
      return isOrderCorrect(step, value as string[])
    case "match":
      return isMatchCorrect(step, value as string[])
    case "fill":
      return isFillCorrect(step, value as string[])
  }
}

const COMBO_MIN = 3

/** Wrong checks on one step before a lesson offers to show the answer */
const MISSES_TO_SHOW = 2

/** The answer a data step grades as right; puzzle widgets render their own */
const solution = (step: LessonStep): string[] | null => {
  switch (step.type) {
    case "choice":
      return step.correct
    case "order":
      return step.items
    case "match":
      return step.pairs
    case "fill":
      return step.blanks
    default:
      return null
  }
}

const LESSON_CSS = `@keyframes course-shake {
  0%, 100% { transform: translateX(0) }
  25% { transform: translateX(-6px) }
  75% { transform: translateX(6px) }
}`

const LessonPlayer = ({
  courseId,
  lesson,
  nextLessonId,
  exam,
  nextCourseId,
  examAfter,
  learnMore,
  sources,
  examSession,
  shuffleSeed,
}: LessonPlayerProps) => {
  const t = useTranslations("page-courses")
  const locale = useLocale()
  const int = numberFormat(locale)
  const reduceMotion = useReducedMotion()
  const { completeLesson, completeExam } = useCourseProgress()
  const lessonSession = useLessonSession(courseId, lesson.id, !exam)

  // The floating widget covers the footer buttons; steps have their own report flag
  const { setShowFeedbackWidget } = useContext(FeedbackWidgetContext)
  useEffect(() => {
    setShowFeedbackWidget(false)
    return () => setShowFeedbackWidget(true)
  }, [setShowFeedbackWidget])

  // A resumed Course Mastery attempt picks up after the answers already saved
  const resumed = examSession?.answered ?? {}
  const [index, setIndex] = useState(() =>
    Math.min(Object.keys(resumed).length, lesson.steps.length - 1)
  )
  const [values, setValues] = useState<Record<string, StepValue>>(resumed)
  const [status, setStatus] = useState<StepStatus>("answering")
  const [firstTry, setFirstTry] = useState<Record<string, boolean>>({})
  const [misses, setMisses] = useState<Record<string, number>>({})
  // Steps passed by showing the answer: no "Correct" verdict
  const [shown, setShown] = useState<Record<string, boolean>>({})
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [examFinish, setExamFinish] = useState<ExamFinish | null>(null)
  const [combo, setCombo] = useState(0)
  const [reward, setReward] = useState<LessonReward | ExamReward | null>(null)
  const [accuracy, setAccuracy] = useState(1)
  const [firstTryCount, setFirstTryCount] = useState({ right: 0, total: 0 })
  // Furthest step reached: steps before it were passed and can be revisited
  const [furthest, setFurthest] = useState(0)
  // Option order for this attempt. Made after mount so the server render
  // (authored order) and hydration match; a restart makes a new one
  const [attemptSeed, setAttemptSeed] = useState<string | null>(null)
  useEffect(() => {
    if (!shuffleSeed) setAttemptSeed(newAttemptSeed())
  }, [shuffleSeed])
  const seed = shuffleSeed ?? attemptSeed

  const restart = () => {
    trackCourseEvent("Lesson restart", `${courseId}/${lesson.id}`)
    if (examSession) return examSession.restart()
    void lessonSession.restart()
    setIndex(0)
    setFurthest(0)
    setValues({})
    setStatus("answering")
    setFirstTry({})
    setMisses({})
    setShown({})
    setCombo(0)
    setReward(null)
    setAttemptSeed(newAttemptSeed())
    window.scrollTo({ top: 0 })
  }

  // A new step opens at the top (one scrolled down to Continue would hide the
  // next prompt) and takes focus so screen readers announce it. It mounts
  // only once the old step has animated out, hence the ref callback
  const focusStep = useRef(index > 0)
  const stepRef = useCallback((node: HTMLDivElement | null) => {
    if (!node || !focusStep.current) return
    focusStep.current = false
    node.focus({ preventScroll: true })
  }, [])
  const showStep = (next: number) => {
    focusStep.current = true
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" })
    setIndex(next)
  }

  const step = lesson.steps[index]
  const keyFor = (suffix: string) =>
    stepKey(courseId, lesson.id, step.id, suffix)
  const value = values[step.id]
  const setValue = (next: StepValue) =>
    setValues((prev) => ({ ...prev, [step.id]: next }))
  const clearValue = (id: string) =>
    setValues((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })

  const total = lesson.steps.length
  const answered = status === "correct"
  const progressValue = reward
    ? 100
    : ((index + 1 + (answered ? 1 : 0)) / (total + 1)) * 100

  const recordResult = (correct: boolean) => {
    if (step.id in firstTry) return
    trackCourseEvent(
      "Step answer",
      `${courseId}/${lesson.id}/${step.id}`,
      correct ? 1 : 0
    )
    setFirstTry((prev) => ({ ...prev, [step.id]: correct }))
    setCombo((c) => (correct ? c + 1 : 0))
  }

  const handleCheck = () => {
    // A prediction only reveals its feedback: no verdict, nothing recorded
    if (isPrediction(step)) return setStatus("correct")
    const correct = grade(step, value)
    recordResult(correct)
    if (!correct)
      setMisses((prev) => ({ ...prev, [step.id]: (prev[step.id] ?? 0) + 1 }))
    setStatus(correct ? "correct" : "incorrect")
  }

  // Already scored as missed, so showing changes no XP or accuracy
  const handleShow = () => {
    trackCourseEvent("Answer shown", `${courseId}/${lesson.id}/${step.id}`)
    const answer = solution(step)
    if (answer) setValue(answer)
    setShown((prev) => ({ ...prev, [step.id]: true }))
    setStatus("correct")
    focusContinue.current = true
  }
  // The Show button unmounts as it's pressed: hand focus to Continue
  const focusContinue = useRef(false)
  const continueRef = useCallback((node: HTMLButtonElement | null) => {
    if (!node || !focusContinue.current) return
    focusContinue.current = false
    node.focus()
  }, [])

  // Sandbox widgets have no verdict: doing the thing unlocks Continue
  const handleWidgetComplete = () => setValue(true)

  const handleRetry = () => {
    // A single-answer pick is cleared; multi picks and placed steps stay so
    // the learner can adjust only the highlighted ones.
    if (step.type === "choice" && !step.multi) setValue([])
    setStatus("answering")
  }

  const handleEdit = (next: StepValue) => {
    setValue(next)
    if (status === "incorrect") setStatus("answering")
  }

  // Puzzle widgets report an answer; the Check button grades it
  const handleWidgetAnswer = (answer: WidgetAnswer | null) => {
    if (answer) handleEdit(answer)
    else {
      clearValue(step.id)
      if (status === "incorrect") setStatus("answering")
    }
  }

  // Course Mastery answers save in the background, one at a time in question
  // order as the server requires, so Next never waits on the network
  const savedRef = useRef<Record<string, string[]>>(resumed)
  const valuesRef = useRef(values)
  useEffect(() => {
    valuesRef.current = values
  }, [values])
  const savingRef = useRef<Promise<boolean>>(Promise.resolve(true))

  /** Queue a save of every answer that differs from what the server holds */
  const saveAnswers = () => {
    savingRef.current = savingRef.current.then(async () => {
      if (!examSession) return true
      for (const { id } of lesson.steps) {
        const picks = valuesRef.current[id] as string[] | undefined
        // Saves go in order: nothing past an unanswered question yet
        if (!picks?.length) break
        const prev = savedRef.current[id]
        if (prev && samePicks(prev, picks)) continue
        if (!(await examSession.submit(id, picks))) return false
        savedRef.current = { ...savedRef.current, [id]: picks }
      }
      return true
    })
    return savingRef.current
  }

  const [confirming, setConfirming] = useState(false)
  const submitRef = useRef<HTMLButtonElement>(null)

  const handleExamNext = async () => {
    if (!examSession || pending) return
    setFailed(false)
    const saving = saveAnswers()
    if (index < total - 1) {
      showStep(index + 1)
      // A failed save is retried with the next one; meanwhile, say so
      if (!(await saving)) setFailed(true)
      return
    }
    // Submitting can't be undone and uses up an attempt: confirm first
    setConfirming(true)
  }

  const handleExamSubmit = async () => {
    if (!examSession || pending) return
    setConfirming(false)
    setFailed(false)
    // Grading waits for the last saves, then covers the whole check
    setPending(true)
    try {
      if (!(await saveAnswers())) return setFailed(true)
      const result = await examSession.finish()
      if (!result) return setFailed(true)
      trackCourseEvent(
        "Course check complete",
        courseId,
        toPercent(result.score)
      )
      setAccuracy(result.score)
      setExamFinish(result)
      setReward(completeExam(courseId, result.score, result.results ?? {}))
    } finally {
      setPending(false)
    }
  }

  // Course Mastery pace: Next unlocks MIN_ANSWER_MS after a question first
  // shows, the pace the server accepts. One timer per question, kept across
  // re-renders and visits; answers resumed from the server don't wait
  const isExamSession = !!examSession
  const shownAtRef = useRef<Record<string, number>>({})
  const [pace, setPace] = useState<{
    id: string
    elapsed: number
    remaining: number
  } | null>(null)
  useEffect(() => {
    if (!isExamSession) return
    const id = step.id
    if (!(id in shownAtRef.current) && valuesRef.current[id]) return
    const shownAt = (shownAtRef.current[id] ??= Date.now())
    const elapsed = Date.now() - shownAt
    const remaining = MIN_ANSWER_MS - elapsed
    if (remaining <= 0) return
    setPace({ id, elapsed, remaining })
    const timer = setTimeout(() => setPace(null), remaining)
    return () => {
      clearTimeout(timer)
      // Leaving early cancels the timeout that ends this wait, which would
      // leave Next locked on return; coming back works out what's left
      setPace(null)
    }
  }, [isExamSession, step.id])
  const waiting = pace?.id === step.id

  const handleExamBack = () => {
    setFailed(false)
    showStep(index - 1)
  }

  // A passed graded step comes back answered and locked; first-try results
  // are already recorded, so revisiting never changes XP or accuracy
  const goTo = (next: number) => {
    const target = lesson.steps[next]
    const passed = next < furthest && isChecked(target)
    showStep(next)
    setFurthest((f) => Math.max(f, next))
    setStatus(passed ? "correct" : "answering")
    // A puzzle widget keeps its answer in its own state and comes back
    // blank, so drop the saved answer: Check can't grade what isn't shown
    if (!passed && target.type === "interactive" && isGraded(target))
      clearValue(target.id)
  }

  const handleBack = () => goTo(index - 1)

  const handleContinue = () => {
    if (index < total - 1) {
      goTo(index + 1)
      return
    }
    const graded = lesson.steps.filter(isGraded)
    const results = Object.fromEntries(
      graded.map(({ id }) => [id, !!firstTry[id]])
    )
    const right = graded.filter(({ id }) => results[id]).length
    const score = graded.length ? right / graded.length : 1
    setAccuracy(score)
    setFirstTryCount({ right, total: graded.length })
    if (!exam) lessonSession.complete(score)
    if (exam)
      trackCourseEvent("Course check complete", courseId, toPercent(score))
    else
      trackCourseEvent(
        "Lesson complete",
        `${courseId}/${lesson.id}`,
        toPercent(score)
      )
    setReward(
      exam
        ? completeExam(courseId, score, results)
        : completeLesson(courseId, lesson.id, score, results)
    )
  }

  const canContinue =
    !reward &&
    (status === "correct" || (!isChecked(step) && isReady(step, value)))
  const explored =
    step.type === "interactive" && !isGraded(step) && value === true

  // Enter triggers the footer's enabled button, whichever it is
  const footerKind: "next" | "check" | "retry" | "continue" | null = reward
    ? null
    : examSession
      ? isReady(step, value) && !waiting
        ? "next"
        : null
      : status === "incorrect"
        ? "retry"
        : canContinue
          ? "continue"
          : isChecked(step) && isReady(step, value)
            ? "check"
            : null
  const footerActionRef = useRef<(() => void) | null>(null)
  useEffect(() => {
    footerActionRef.current =
      footerKind === "next"
        ? handleExamNext
        : footerKind === "check"
          ? handleCheck
          : footerKind === "retry"
            ? handleRetry
            : footerKind === "continue"
              ? handleContinue
              : null
  })

  useEffect(() => {
    if (!footerKind) return
    const onEnter = (event: KeyboardEvent) => {
      if (event.key !== "Enter" || event.repeat || event.isComposing) return
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return
      const target = event.target as HTMLElement | null
      // Where Enter already means something: text entry, links, popup
      // triggers, dialogs, the footer buttons (their native click) and any
      // enabled control, such as a tile or widget button, even once the
      // answer is in. Radios and checkboxes don't use Enter
      if (
        target?.closest(
          "input:not([type=range]), textarea, select, [contenteditable], a, [aria-haspopup], [role=dialog], [data-footer-actions], button:not([role=radio]):not([role=checkbox]):not(:disabled), [role=button]"
        )
      )
        return
      event.preventDefault()
      footerActionRef.current?.()
    }
    window.addEventListener("keydown", onEnter, true)
    return () => window.removeEventListener("keydown", onEnter, true)
  }, [footerKind])

  // The arrows step back and forward (the footer's rules apply), mirrored for
  // right-to-left languages
  const { isRtl } = getDirection(locale as Lang)
  const backRef = useRef<(() => void) | null>(null)
  useEffect(() => {
    backRef.current =
      index === 0 || pending
        ? null
        : isExamSession
          ? handleExamBack
          : handleBack
  })
  useEffect(() => {
    if (reward) return
    const onArrow = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return
      // A focused control already used the arrow (radio group, slider)
      if (event.shiftKey || event.defaultPrevented) return
      const target = event.target as HTMLElement | null
      if (
        target?.closest(
          "input, textarea, select, [contenteditable], [role=dialog]"
        )
      )
        return
      const forward = (event.key === "ArrowRight") !== isRtl
      const action = forward
        ? footerKind === "next" || footerKind === "continue"
          ? footerActionRef.current
          : null
        : backRef.current
      if (!action) return
      event.preventDefault()
      action()
    }
    window.addEventListener("keydown", onArrow)
    return () => window.removeEventListener("keydown", onArrow)
  }, [reward, footerKind, isRtl])

  const feedbackKey = (() => {
    if (status === "answering" || !isChecked(step)) return null
    if (step.type === "choice")
      return (
        choiceFeedbackKey(step, value as string[], keyFor) ??
        "page-courses-missed-option"
      )
    if (status === "correct") return keyFor("explain")
    if (step.type === "order") return "page-courses-order-wrong"
    if (step.type === "match") return "page-courses-match-wrong"
    if (step.type === "fill") return "page-courses-fill-wrong"
    return null
  })()
  const feedback =
    status === "incorrect" && isWidgetAnswer(value)
      ? value.hint
      : feedbackKey && t(feedbackKey)

  const revealed = !!shown[step.id] && status === "correct"
  const canShow =
    !exam && status === "incorrect" && (misses[step.id] ?? 0) >= MISSES_TO_SHOW

  const reviewing = index < furthest
  const showCombo =
    !reviewing &&
    status === "correct" &&
    combo >= COMBO_MIN &&
    firstTry[step.id]

  // Footer flag: beside the main button from md; on mobile, in the verdict or
  // explanation row when there is one
  const prediction = isPrediction(step)
  // A shown answer reads like a prediction's reveal: no verdict colours
  const neutral = prediction || revealed
  const verdictText = neutral
    ? courseText
    : status === "correct"
      ? "text-green-700 dark:text-green-400"
      : "text-error dark:text-red-400"
  const hasFeedbackRow = explored || (status !== "answering" && isChecked(step))

  // Completion recap: each missed step's prompt and the note a right answer shows
  const missedSteps = reward
    ? lesson.steps
        .filter((s) => isGraded(s) && !firstTry[s.id])
        .map((s) => {
          const key = (suffix: string) =>
            stepKey(courseId, lesson.id, s.id, suffix)
          return {
            prompt: key("prompt"),
            explain:
              (s.type === "choice" && choiceFeedbackKey(s, s.correct, key)) ||
              key("explain"),
          }
        })
    : []
  const reportFlag = (className?: string) => (
    <ReportProblemButton
      courseId={courseId}
      lessonId={lesson.id}
      stepId={step.id}
      answer={Array.isArray(value) ? value : undefined}
      className={className}
    />
  )

  // One h1 per page: visible on the first step only (under a concept step's
  // art), screen-reader only after that so later steps keep the outline
  const titleText = exam
    ? `${t(`${courseId}-title`)}: ${t("page-courses-exam-title")}`
    : t(`${courseId}-${lesson.id}-title`)
  const titleVisible = index === 0 && !reward
  const titleInStep = titleVisible && step.type === "concept" && !step.takeaway
  const title = (
    <h1
      className={cn(
        "m-0",
        titleVisible
          ? "text-xl text-(--course-strong) dark:text-(--course-bright)"
          : "sr-only"
      )}
    >
      {titleText}
    </h1>
  )

  const renderStep = () => {
    switch (step.type) {
      case "concept":
        return (
          <ConceptStep
            step={step}
            keyFor={keyFor}
            title={titleInStep ? title : undefined}
          />
        )
      case "choice":
        return (
          <ChoiceStep
            step={step}
            keyFor={keyFor}
            value={(value as string[]) ?? []}
            onChange={handleEdit}
            status={status}
            reveal={exam}
            seed={seed}
          />
        )
      case "order":
        return (
          <OrderStep
            step={step}
            keyFor={keyFor}
            value={(value as string[]) ?? []}
            onChange={handleEdit}
            status={status}
          />
        )
      case "match":
        return (
          <MatchStep
            step={step}
            keyFor={keyFor}
            value={(value as string[]) ?? []}
            onChange={handleEdit}
            status={status}
          />
        )
      case "fill":
        return (
          <FillStep
            step={step}
            keyFor={keyFor}
            value={(value as string[]) ?? []}
            onChange={handleEdit}
            status={status}
          />
        )
      case "interactive":
        return (
          <InteractiveStep
            step={step}
            keyFor={keyFor}
            onComplete={handleWidgetComplete}
            onAnswer={handleWidgetAnswer}
            locked={status === "correct"}
            wrong={status === "incorrect"}
            // A widget remounts blank on a revisit, so a passed one shows an answer
            reveal={revealed || (reviewing && status === "correct")}
          />
        )
    }
  }

  const lessonAction =
    status === "incorrect" ? (
      <Button
        variant="ghost"
        onClick={handleRetry}
        className={cn(chunkyButton, "w-full border-red-800 bg-error md:w-auto")}
      >
        {t("page-courses-try-again")}
      </Button>
    ) : canContinue ? (
      <Button
        ref={continueRef}
        variant="ghost"
        onClick={handleContinue}
        className={cn(
          chunkyButton,
          "w-full md:w-auto",
          status === "correct" && !neutral && "border-green-800 bg-green-700"
        )}
      >
        {t("page-courses-continue")}
      </Button>
    ) : !isChecked(step) ? (
      <Button
        variant="ghost"
        disabled
        className={cn(chunkyButton, "w-full md:w-auto")}
      >
        {t("page-courses-continue")}
      </Button>
    ) : (
      <Button
        variant="ghost"
        onClick={handleCheck}
        disabled={!isReady(step, value)}
        className={cn(chunkyButton, "w-full md:w-auto")}
      >
        {prediction
          ? t("page-courses-predict-reveal")
          : t("page-courses-check")}
      </Button>
    )

  return (
    <div
      id={MAIN_CONTENT_ID}
      tabIndex={-1}
      style={lessonThemeStyle()}
      className="flex min-h-[calc(100dvh-5rem)] scroll-mt-24 flex-col outline-none"
    >
      <style>{LESSON_CSS}</style>
      <div
        className={cn(
          lessonColumn,
          "flex w-full flex-1 flex-col gap-6 pt-6 pb-10"
        )}
      >
        <div className="flex items-center gap-3">
          <Progress
            value={progressValue}
            aria-label={t("page-courses-step-progress", {
              current: index + 1,
              total,
            })}
            className="flex-1 bg-background-highlight *:data-[slot=progress-indicator]:bg-(--course)"
          />
          {/* Right answers in a row (none in Course Mastery: no verdicts).
              The flame and orange belong to the day streak */}
          {!exam && (
            <span
              className={cn(
                "flex shrink-0 items-center gap-1 font-bold tabular-nums transition-colors",
                combo > 0 ? courseText : "text-body-medium"
              )}
              aria-hidden
            >
              <CheckCheck className="size-5" />
              {int.format(combo)}
            </span>
          )}
          <ExitLessonButton
            href={courseHref(courseId)}
            confirm={!reward && (index > 0 || Object.keys(values).length > 0)}
            onLeave={() =>
              !reward &&
              trackCourseEvent(
                "Lesson exit",
                `${courseId}/${lesson.id}/${step.id}`,
                undefined,
                { immediate: true }
              )
            }
          />
        </div>

        {!titleInStep && title}

        {reward && exam && "passed" in reward ? (
          <ExamComplete
            reward={reward}
            score={accuracy}
            passMark={EXAM_PASS_MARK}
            // Only a pass comes back with results to review
            results={
              examFinish?.results
                ? lesson.steps.map((s) => ({
                    stepId: s.id,
                    correct: !!examFinish.results?.[s.id],
                  }))
                : []
            }
            retakeBlocked={
              examFinish && examFinish.attemptsLeft === 0
                ? t("page-courses-exam-limit-reached")
                : undefined
            }
            attemptsLeft={examFinish?.attemptsLeft}
            keyFor={(stepId, suffix) =>
              stepKey(courseId, lesson.id, stepId, suffix)
            }
            courseHref={courseHref(courseId)}
            nextCourseId={nextCourseId}
            sources={sources}
            onRetake={restart}
          />
        ) : reward ? (
          <LessonComplete
            reward={reward}
            accuracy={accuracy}
            firstTry={firstTryCount}
            courseHref={courseHref(courseId)}
            nextHref={
              nextLessonId
                ? lessonHref(courseId, nextLessonId)
                : examAfter
                  ? examHref(courseId)
                  : undefined
            }
            nextTitle={
              nextLessonId
                ? t(`${courseId}-${nextLessonId}-title`)
                : examAfter
                  ? t(`${courseId}-title`)
                  : undefined
            }
            nextIsExam={!nextLessonId && examAfter}
            learnMore={learnMore}
            missed={missedSteps}
          />
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step.id}
              ref={stepRef}
              tabIndex={-1}
              className="outline-none"
              // In from the end side, out to the start, mirrored for RTL
              initial={
                reduceMotion ? false : { opacity: 0, x: isRtl ? -40 : 40 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, x: isRtl ? 40 : -40 }
              }
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <span className="sr-only">
                {t("page-courses-step-progress", { current: index + 1, total })}
              </span>
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {!reward && (
        <div
          aria-live="polite"
          className={cn(
            "sticky bottom-0 z-10 border-t-2 transition-colors duration-200",
            status === "answering" &&
              (explored
                ? "border-transparent bg-(--course-soft)"
                : "border-border bg-background"),
            status === "correct" &&
              (neutral
                ? "border-transparent bg-(--course-soft)"
                : "border-transparent bg-success-light dark:bg-success-dark"),
            status === "incorrect" &&
              "border-transparent bg-error-light dark:bg-error-dark"
          )}
        >
          <div className={cn(lessonColumn, "flex flex-col gap-4 py-5")}>
            <AnimatePresence mode="wait">
              {explored && (
                <motion.div
                  key="explored"
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3"
                >
                  <Lightbulb
                    className="size-8 shrink-0 text-(--course-strong) dark:text-(--course-bright)"
                    aria-hidden
                  />
                  <p className="m-0 flex-1">{t(keyFor("explain"))}</p>
                  {reportFlag(cn("-my-1 md:hidden", courseText))}
                </motion.div>
              )}
              {status !== "answering" && isChecked(step) && (
                <motion.div
                  key={status}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-3"
                >
                  {neutral ? (
                    <Lightbulb
                      className={cn("size-10 shrink-0", courseText)}
                      aria-hidden
                    />
                  ) : status === "correct" ? (
                    <CheckCircle2
                      className="size-10 shrink-0 text-green-700 dark:text-green-400"
                      aria-hidden
                    />
                  ) : (
                    <XCircle
                      className="size-10 shrink-0 text-error dark:text-red-400"
                      aria-hidden
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p
                        className={cn(
                          "m-0 flex flex-wrap items-center gap-2 text-xl font-black",
                          verdictText
                        )}
                      >
                        {prediction
                          ? t("page-courses-predict-heading")
                          : revealed
                            ? t("page-courses-answer-shown")
                            : status === "correct"
                              ? t("page-courses-correct")
                              : t("page-courses-incorrect")}
                        {showCombo && (
                          <motion.span
                            initial={reduceMotion ? false : { scale: 0.4 }}
                            animate={{ scale: 1 }}
                            className="inline-flex items-center gap-1 rounded-full bg-(--course) px-2 py-0.5 text-sm text-white"
                          >
                            <CheckCheck className="size-4" aria-hidden />
                            {t("page-courses-combo", {
                              count: int.format(combo),
                            })}
                          </motion.span>
                        )}
                      </p>
                      {reportFlag(cn("-my-2 md:hidden", verdictText))}
                    </div>
                    {feedback && <p className="m-0 mt-1">{feedback}</p>}
                    {canShow && (
                      <Button
                        variant="link"
                        onClick={handleShow}
                        className="mt-1 h-auto min-h-0 p-0 font-bold text-error active:text-error dark:text-red-400 dark:active:text-red-400 hover-link:!text-red-600 dark:hover-link:!text-red-300"
                      >
                        {t("page-courses-show-answer")}
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {failed && (
              <p role="alert" className="m-0 text-error dark:text-red-400">
                {t("page-courses-exam-request-failed")}
              </p>
            )}

            {/* Main button: full width on mobile, end-aligned from md */}
            <div
              data-footer-actions
              className="flex items-center justify-end gap-3"
            >
              {reportFlag(
                cn(
                  status === "answering" ? courseText : verdictText,
                  hasFeedbackRow && "max-md:hidden"
                )
              )}
              {examSession ? (
                <>
                  {index > 0 && (
                    <Button
                      variant="ghost"
                      onClick={handleExamBack}
                      disabled={pending}
                      className={cn(chunkyButtonSecondary, "w-full md:w-auto")}
                    >
                      {t("page-courses-exam-previous")}
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    onClick={handleExamNext}
                    disabled={!isReady(step, value) || pending || waiting}
                    className={cn(
                      chunkyButton,
                      "relative w-full overflow-hidden md:w-auto"
                    )}
                  >
                    {/* Runs with the timer but shows only once an answer is
                        picked early, filling up to when Next unlocks */}
                    {waiting && pace && !reduceMotion && (
                      <motion.span
                        key={pace.id}
                        aria-hidden
                        className={cn(
                          "absolute inset-0 origin-left bg-(--course) transition-opacity rtl:origin-right",
                          isReady(step, value) ? "opacity-60" : "opacity-0"
                        )}
                        initial={{ scaleX: pace.elapsed / MIN_ANSWER_MS }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: pace.remaining / 1000,
                          ease: "linear",
                        }}
                      />
                    )}
                    <span className="relative">
                      {index < total - 1
                        ? t("page-courses-exam-next")
                        : pending
                          ? t("page-courses-checking")
                          : t("page-courses-exam-submit")}
                    </span>
                  </Button>
                </>
              ) : (
                <>
                  {index > 0 && (
                    <Button
                      variant="ghost"
                      onClick={handleBack}
                      className={cn(chunkyButtonSecondary, "w-full md:w-auto")}
                    >
                      {t("page-courses-exam-previous")}
                    </Button>
                  )}
                  {lessonAction}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {examSession && (
        <Dialog
          variant="stacked"
          open={confirming}
          onOpenChange={setConfirming}
        >
          <DialogContent
            // Enter confirms: the second deliberate press after Submit
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              submitRef.current?.focus()
            }}
          >
            <DialogHeader>
              <DialogTitle>{t("page-courses-exam-confirm-title")}</DialogTitle>
            </DialogHeader>
            <DialogDescription>
              {examSession.attemptsLeft > 0
                ? t("page-courses-exam-confirm-description")
                : t("page-courses-exam-confirm-last")}
            </DialogDescription>
            <DialogFooter className="flex flex-wrap justify-end gap-2">
              <DialogClose asChild>
                <Button variant="outline" isSecondary>
                  {t("page-courses-exam-keep-reviewing")}
                </Button>
              </DialogClose>
              <Button ref={submitRef} onClick={handleExamSubmit}>
                {t("page-courses-exam-submit")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

export default LessonPlayer
