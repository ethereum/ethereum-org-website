"use client"

import { type ReactNode, useRef } from "react"
import { Info, RotateCcw } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/buttons/Button"

import { cn } from "@/lib/utils/cn"

import { chunkyButtonSecondary, courseText } from "../theme"

/** Common frame for lesson widgets */
const WidgetShell = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => (
  <div
    className={cn(
      "flex flex-col gap-5 rounded-3xl border-2 border-(--course-soft) bg-(--course-softer) p-4 md:p-6",
      className
    )}
  >
    {children}
  </div>
)

/**
 * A widget's action buttons span its width: equal shares side by side,
 * stacked on phones
 */
export const widgetActions = "flex flex-col gap-3 sm:flex-row sm:*:flex-1"

/** How to work a step's controls, set apart from the prompt above it */
export const StepHint = ({
  children,
  id,
  className,
}: {
  children: ReactNode
  id?: string
  className?: string
}) => (
  <p
    id={id}
    className={cn(
      "m-0 flex items-start gap-2 border-s-4 border-(--course) ps-3 text-body-medium",
      className
    )}
  >
    <Info aria-hidden className={cn("mt-0.5 size-5 shrink-0", courseText)} />
    <span>{children}</span>
  </p>
)

/**
 * Says that code a widget loads on demand didn't arrive. Leave `onRetry` out
 * when the control that failed can be pressed again. Render it even when
 * nothing failed: it takes focus as its own button unmounts
 */
export const WidgetLoadError = ({
  failed,
  onRetry,
}: {
  failed: boolean
  onRetry?: () => void
}) => {
  const t = useTranslations("page-courses")
  const ref = useRef<HTMLDivElement>(null)
  return (
    // Out of the flow when empty, so it adds no flex gap
    <div
      ref={ref}
      role="alert"
      tabIndex={-1}
      className="flex flex-col gap-3 outline-none empty:absolute"
    >
      {failed && (
        <p className="m-0 text-error dark:text-red-400">
          {t("page-courses-exam-request-failed")}
        </p>
      )}
      {failed && onRetry && (
        <Button
          variant="ghost"
          onClick={() => {
            ref.current?.focus()
            onRetry()
          }}
          className={cn(chunkyButtonSecondary, "max-sm:w-full sm:self-start")}
        >
          <RotateCcw />
          {t("page-courses-try-again")}
        </Button>
      )}
    </div>
  )
}

export default WidgetShell
