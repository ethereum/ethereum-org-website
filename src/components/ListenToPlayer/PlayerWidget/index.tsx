import { useEffect, useRef, useState } from "react"
import {
  CirclePause,
  CirclePlay,
  Maximize2,
  Minimize2,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react"

import AutoplayIcon from "@/components/icons/listen-to/autoplay.svg"
import Tooltip from "@/components/Tooltip"
import { Spinner } from "@/components/ui/spinner"

import { cn } from "@/lib/utils/cn"
import { isMobile } from "@/lib/utils/isMobile"
import { trackCustomEvent } from "@/lib/utils/matomo"

const PlayerButton = ({
  children,
  tooltipContent,
}: {
  children: React.ReactNode
  tooltipContent: string
}) => {
  return isMobile() ? (
    children
  ) : (
    <Tooltip content={tooltipContent} asChild>
      {children}
    </Tooltip>
  )
}

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

interface PlayerWidgetProps {
  title: string
  duration: number
  timeRemaining: number
  onSeek: (time: number) => void
  isPlaying: boolean
  isLoading: boolean
  handlePlayPause: () => void
  autoplay: boolean
  setAutoplay: (autoplay: boolean) => void
  handlePrevious: () => void
  handleNext: () => void
  playbackSpeed: number
  handlePlaybackSpeed: (playbackSpeed: number) => void
  handleCloseWidget: () => void
  isExpanded: boolean
  setIsExpanded: (isExpanded: boolean) => void
  currentTrackIndex: number
  totalTracks: number
}

const PlayerWidget = ({
  title,
  duration,
  timeRemaining,
  onSeek,
  isPlaying,
  isLoading,
  handlePlayPause,
  autoplay,
  setAutoplay,
  handlePrevious,
  handleNext,
  playbackSpeed,
  handlePlaybackSpeed,
  handleCloseWidget,
  isExpanded,
  setIsExpanded,
  currentTrackIndex,
  totalTracks,
}: PlayerWidgetProps) => {
  const elapsed = Math.min(duration, Math.max(0, duration - timeRemaining))
  const progress = duration > 0 ? (elapsed / duration) * 100 : 0
  const [showSpeedMenu, setShowSpeedMenu] = useState(false)
  const speedMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        speedMenuRef.current &&
        !speedMenuRef.current.contains(event.target as Node)
      ) {
        setShowSpeedMenu(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const speedOptions = [0.5, 1.0, 1.5, 2.0]

  return (
    <div
      className={cn(
        "w-80 border bg-background shadow-lg",
        isExpanded ? "rounded-base p-4" : "rounded-t-base border-b-0 p-2"
      )}
    >
      <div
        className={cn("flex flex-col gap-2", isExpanded ? "block" : "hidden")}
      >
        <div className="flex justify-between">
          <p className="text-sm leading-base font-bold">{title}</p>
          <Tooltip content={"Collapse"} asChild>
            <button
              className="cursor-pointer text-body-medium hover:text-body"
              aria-label={"Collapse"}
              onClick={() => {
                setIsExpanded(!isExpanded)
                trackCustomEvent({
                  eventCategory: "Audio",
                  eventAction: "click",
                  eventName: "minimize",
                })
              }}
            >
              <Minimize2 className="-m-1 stroke-1" />
            </button>
          </Tooltip>
        </div>
        <div className="flex items-center justify-between">
          <div className="relative h-0.5 w-[240px] rounded bg-background-highlight">
            {/* Wider than the bar by half a thumb each side, so the hidden thumb lines up with the dot */}
            <input
              type="range"
              min={0}
              max={duration}
              step={1}
              value={elapsed}
              onChange={(e) => onSeek(Number(e.target.value))}
              aria-label={title}
              aria-valuetext={`${formatTime(elapsed)} / ${formatTime(duration)}`}
              className="peer absolute -inset-x-2 top-1/2 z-1 h-6 w-[calc(100%+1rem)] -translate-y-1/2 cursor-pointer touch-none appearance-none opacity-0 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:border-0 [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:appearance-none"
            />
            <div
              className="absolute top-0 left-0 h-full rounded bg-primary"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-md outline-offset-2 outline-primary transition-transform peer-hover:scale-110 peer-focus-visible:outline-2"
              style={{ left: `${progress}%` }}
            />
          </div>
          <div className="text-sm text-body-medium">
            {formatTime(timeRemaining)}
          </div>
        </div>
        <div className="flex items-center justify-between gap-10">
          <div ref={speedMenuRef} className="relative">
            <PlayerButton tooltipContent={"Playback speed"}>
              <button
                className="w-[24px] cursor-pointer text-right text-xs leading-base font-bold text-body-medium hover:text-body"
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                title={`Playback speed`}
                aria-label={"Playback speed"}
              >
                {playbackSpeed}x
              </button>
            </PlayerButton>
            {showSpeedMenu && (
              <div className="absolute bottom-full left-0 z-1 mb-2 rounded-lg border bg-background shadow-lg">
                {speedOptions.map((speed) => (
                  <button
                    key={speed}
                    className="cursor-pointer px-4 py-1 text-xs hover:bg-background-highlight"
                    onClick={() => {
                      handlePlaybackSpeed(speed)
                      setShowSpeedMenu(false)
                    }}
                  >
                    {speed}x
                  </button>
                ))}
              </div>
            )}
          </div>
          <PlayerButton tooltipContent={"Previous"}>
            <button
              className={cn(
                "cursor-pointer text-2xl hover:text-primary",
                currentTrackIndex === 0 ? "text-disabled" : "text-body-medium"
              )}
              onClick={handlePrevious}
              title="Previous"
              aria-label={"Previous"}
            >
              <SkipBack className="stroke-[1.5]" />
            </button>
          </PlayerButton>
          <PlayerButton tooltipContent={isPlaying ? "Pause" : "Play"}>
            <button
              className="text-//[32px] cursor-pointer text-primary hover:text-primary-hover"
              onClick={handlePlayPause}
              title={isPlaying ? "Pause" : "Play"}
              aria-label={isPlaying ? "Pause" : "Play"}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <Spinner className="text-[2rem]" />
              ) : isPlaying ? (
                <CirclePause className="size-8 stroke-[1.5]" />
              ) : (
                <CirclePlay className="size-8 stroke-[1.5]" />
              )}
            </button>
          </PlayerButton>
          <PlayerButton tooltipContent={"Next"}>
            <button
              className={cn(
                "cursor-pointer text-2xl hover:text-primary",
                currentTrackIndex === totalTracks - 1
                  ? "text-disabled"
                  : "text-body-medium"
              )}
              onClick={handleNext}
              title="Next"
              aria-label={"Next"}
            >
              <SkipForward className="stroke-[1.5]" />
            </button>
          </PlayerButton>
          <PlayerButton
            tooltipContent={autoplay ? "Disable autoplay" : "Enable autoplay"}
          >
            <button
              className={cn(
                "cursor-pointer text-base",
                autoplay ? "text-primary" : "text-disabled",
                "hover:text-primary-hover"
              )}
              onClick={() => setAutoplay(!autoplay)}
              title={autoplay ? "Disable autoplay" : "Enable autoplay"}
              aria-label={autoplay ? "Disable autoplay" : "Enable autoplay"}
            >
              <AutoplayIcon />
            </button>
          </PlayerButton>
        </div>
      </div>

      <div
        className={cn(
          "flex-row items-center justify-between",
          isExpanded ? "hidden" : "flex"
        )}
      >
        <div className="flex flex-row items-center gap-2">
          <PlayerButton tooltipContent={isPlaying ? "Pause" : "Play"}>
            <button
              className="cursor-pointer text-primary hover:text-primary-hover"
              onClick={handlePlayPause}
              title={isPlaying ? "Pause" : "Play"}
              aria-label={isPlaying ? "Pause" : "Play"}
              aria-busy={isLoading}
            >
              {isLoading ? (
                <Spinner className="text-[2rem]" />
              ) : isPlaying ? (
                <CirclePause className="size-8" />
              ) : (
                <CirclePlay className="size-8" />
              )}
            </button>
          </PlayerButton>
          <div className="text-sm text-body-medium">
            {formatTime(timeRemaining)}
          </div>
        </div>
        <div className="flex flex-row gap-6">
          <PlayerButton tooltipContent={"Expand"}>
            <button
              className="cursor-pointer text-disabled hover:text-body"
              title={"Expand"}
              aria-label={"Expand"}
              onClick={() => {
                setIsExpanded(!isExpanded)
                trackCustomEvent({
                  eventCategory: "Audio",
                  eventAction: "click",
                  eventName: "expand",
                })
              }}
            >
              <Maximize2 className="stroke-1" />
            </button>
          </PlayerButton>
          <PlayerButton tooltipContent={"Close"}>
            <button
              className="cursor-pointer text-disabled hover:text-body"
              title={"Close"}
              aria-label={"Close"}
              onClick={() => {
                setIsExpanded(!isExpanded)
                handleCloseWidget()
              }}
            >
              <X className="stroke-[1.5]" />
            </button>
          </PlayerButton>
        </div>
      </div>
    </div>
  )
}

export default PlayerWidget
