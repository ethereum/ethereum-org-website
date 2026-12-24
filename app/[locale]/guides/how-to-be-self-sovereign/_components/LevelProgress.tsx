"use client"

import { Progress } from "@/components/ui/progress"

import { useDone } from "./progress"

const LevelProgress = ({ ids }: { ids: string[] }) => {
  const { done } = useDone()
  const count = ids.filter((id) => done.has(id)).length
  return (
    <div className="flex items-center gap-3 text-sm">
      <Progress
        value={(count / ids.length) * 100}
        color="primary"
        className="h-1.5 w-24 bg-body-light"
      />
      <span>
        {count} of {ids.length} done
      </span>
    </div>
  )
}

export default LevelProgress
