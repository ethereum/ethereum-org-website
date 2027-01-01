import { CirclePause, CirclePlay } from "lucide-react"

import { Button } from "@/components/ui/buttons/Button"
import { Spinner } from "@/components/ui/spinner"

interface TopOfPagePlayerProps {
  startedPlaying: boolean
  isPlaying: boolean
  isLoading: boolean
  duration: number
  timeRemaining: number
  handlePlayPause: () => void
  className?: string
}

const TopOfPagePlayer = ({
  startedPlaying,
  isPlaying,
  isLoading,
  duration,
  timeRemaining,
  handlePlayPause,
  className,
}: TopOfPagePlayerProps) => (
  <Button
    variant="ghost"
    size="sm"
    isSecondary
    className={className}
    aria-busy={isLoading}
    onClick={handlePlayPause}
  >
    {isLoading ? (
      <Spinner />
    ) : startedPlaying && isPlaying ? (
      <CirclePause />
    ) : (
      <CirclePlay />
    )}
    <span>
      Listen
      <span className="max-sm:hidden">
        {" "}
        to this article{" "}
        <span className="tabular-nums">
          (
          {startedPlaying
            ? `${Math.floor(timeRemaining / 60)}:${String(Math.floor(timeRemaining % 60)).padStart(2, "0")}`
            : `${Math.round(duration / 60)} min`}
          )
        </span>
      </span>
    </span>
  </Button>
)

export default TopOfPagePlayer
