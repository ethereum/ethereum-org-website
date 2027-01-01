"use client"

import type { ReactNode } from "react"

import Checkbox from "@/components/ui/checkbox"

import { cn } from "@/lib/utils/cn"

import { useDone } from "./progress"

const DoneToggle = ({ id, name }: { id: string; name: string }) => {
  const { done, toggle } = useDone()
  const checked = done.has(id)
  return (
    <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-body-medium">
      <Checkbox
        checked={checked}
        onCheckedChange={() => toggle(id)}
        aria-label={`${name}: done`}
      />
      <span aria-hidden>{checked ? "Done" : "Mark done"}</span>
    </label>
  )
}

export const DoneCard = ({
  id,
  name,
  children,
}: {
  id: string
  name: string
  children: ReactNode
}) => {
  const { done, toggle } = useDone()
  const checked = done.has(id)
  return (
    <label
      className={cn(
        "flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 transition-colors hover:border-primary-hover",
        checked && "border-primary bg-primary-low-contrast"
      )}
    >
      {children}
      <span className="mt-auto flex items-center gap-2 pt-2 text-sm text-body-medium">
        <Checkbox
          checked={checked}
          onCheckedChange={() => toggle(id)}
          aria-label={`${name}: done`}
        />
        <span aria-hidden>{checked ? "Done" : "Mark done"}</span>
      </span>
    </label>
  )
}

export default DoneToggle
