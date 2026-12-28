"use client"

import { useContext, useEffect, useEffectEvent, useRef, useState } from "react"
import { Howl } from "howler"
import { useLocale, useTranslations } from "next-intl"
import { Portal } from "@radix-ui/react-portal"

import PlayerWidget from "@/components/ListenToPlayer/PlayerWidget"
import TopOfPagePlayer from "@/components/ListenToPlayer/TopOfPagePlayer"

import { cn } from "@/lib/utils/cn"
import { trackCustomEvent } from "@/lib/utils/matomo"

import { getPlaylistBySlug } from "@/data/listen-to-feature/playlist"

import { FeedbackWidgetContext } from "@/contexts/FeedbackWidgetContext"

type ListenToPlayerProps = {
  slug: string
  className?: string
}
const ListenToPlayer = ({ slug, className }: ListenToPlayerProps) => {
  const locale = useLocale()
  const { setShowFeedbackWidget } = useContext(FeedbackWidgetContext)
  const { playlist, index } = getPlaylistBySlug(slug)

  const t = useTranslations("common")
  const [startedPlaying, setStartedPlaying] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showWidget, setShowWidget] = useState(false)
  const [sound, setSound] = useState<Howl | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [autoplay, setAutoplay] = useState(true)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(index)
  const [countdown, setCountdown] = useState(0)
  const [isExpanded, setIsExpanded] = useState(true)
  // Howler queues calls made while play() is starting and may never run them,
  // so seek and pause wait for the play event instead
  const isStarting = useRef(false)
  const pendingSeek = useRef<number | null>(null)
  const duration = playlist[currentTrackIndex]?.duration ?? 0
  const [timeRemaining, setTimeRemaining] = useState(duration)

  useEffect(() => {
    setShowFeedbackWidget(!showWidget)
    return () => setShowFeedbackWidget(true)
  }, [showWidget, setShowFeedbackWidget])

  // Creating the Howl fetches the audio. iOS only lets it play if the first one
  // is created inside the tap; later tracks reuse the same audio element.
  const createSound = () => {
    setIsLoading(true)
    setSound(
      new Howl({ src: [playlist[currentTrackIndex].audioFile], html5: true })
    )
  }

  const goToTrack = (trackIndex: number) => {
    pendingSeek.current = null
    setCountdown(0)
    setSound(null)
    setTimeRemaining(playlist[trackIndex].duration)
    setCurrentTrackIndex(trackIndex)
  }

  const startSound = (howl: Howl) => {
    if (isStarting.current) return
    isStarting.current = true
    howl.play()
  }

  const pauseSound = () => {
    setIsPlaying(false)
    if (isLoading) {
      setIsLoading(false)
      setSound(null)
    } else if (!isStarting.current) {
      sound?.pause()
    }
  }

  const handleSeek = (time: number) => {
    // During the countdown the track has ended: resume it instead of moving on
    setCountdown(0)
    setTimeRemaining(duration - time)
    if (!sound || isStarting.current) {
      pendingSeek.current = time
      return
    }
    if (isPlaying) sound.pause()
    sound.seek(time)
    if (isPlaying) startSound(sound)
  }

  const resetStart = () => {
    isStarting.current = false
    pendingSeek.current = null
  }

  const onStarted = useEffectEvent((howl: Howl) => {
    const time = pendingSeek.current
    resetStart()
    setIsLoading(false)
    if (!isPlaying) howl.pause()
    if (howl.rate() !== playbackSpeed) howl.rate(playbackSpeed)
    if (time !== null) handleSeek(time)
  })

  const onPlaybackError = useEffectEvent(() => {
    setIsLoading(false)
    setIsPlaying(false)
    // The next play fetches the file again and carries on from here
    setSound(null)
    pendingSeek.current = duration - timeRemaining || null
  })

  // Only runs when a track ends naturally, not when it is skipped
  const onTrackEnd = useEffectEvent(() => {
    resetStart()
    if (autoplay && currentTrackIndex < playlist.length - 1) {
      setCountdown(5)
    } else {
      setIsPlaying(false)
    }
  })

  const onCountdownTick = useEffectEvent(() => {
    if (countdown > 1) {
      setCountdown(countdown - 1)
      return
    }
    trackCustomEvent({
      eventCategory: "Audio",
      eventAction: "automated_next",
      eventName: `${currentTrackIndex + 1}`,
    })
    goToTrack(currentTrackIndex + 1)
  })

  useEffect(() => {
    if (countdown === 0) return
    const timer = setTimeout(() => onCountdownTick(), 1000)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countdown])

  useEffect(() => {
    // A track skipped or auto-advanced to while playing
    if (isPlaying) createSound()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex])

  useEffect(() => {
    if (!sound) return

    // Howler queues its events, so one can still arrive after off()
    let isCurrent = true
    const ifCurrent = (callback: () => void) => () => {
      if (isCurrent) callback()
    }

    sound.on(
      "play",
      ifCurrent(() => onStarted(sound))
    )
    sound.on(
      "loaderror",
      ifCurrent(() => onPlaybackError())
    )
    sound.on(
      "playerror",
      ifCurrent(() => onPlaybackError())
    )
    sound.on(
      "end",
      ifCurrent(() => onTrackEnd())
    )
    startSound(sound)

    return () => {
      isCurrent = false
      // Unloading aborts a pending play(), whose error must not reach the next track
      sound.off()
      sound.unload()
      isStarting.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound])

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null

    if (isPlaying && !isLoading && sound) {
      intervalId = setInterval(() => {
        const currentTime = sound.seek()
        const remaining = duration - currentTime
        setTimeRemaining(remaining)
      }, 1000)
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId)
      }
    }
  }, [isPlaying, isLoading, sound, duration])

  useEffect(() => {
    if (sound) {
      sound.rate(playbackSpeed)
    }
  }, [playbackSpeed, sound])

  // Only show the player if the locale is English and there is a playlist, renders null early
  if (!playlist.length || index === -1 || locale !== "en") return null

  const handlePlayPause = () => {
    if (isPlaying) {
      setCountdown(0)
      pauseSound()
      trackCustomEvent({
        eventCategory: "Audio",
        eventAction: "click",
        eventName: "pause",
      })
    } else {
      if (sound) {
        startSound(sound)
        setTimeRemaining(duration - sound.seek())
      } else {
        createSound()
      }
      if (!startedPlaying) {
        trackCustomEvent({
          eventCategory: "Audio",
          eventAction: "click",
          eventName: "start",
        })
      }
      trackCustomEvent({
        eventCategory: "Audio",
        eventAction: "click",
        eventName: "play",
      })
      setStartedPlaying(true)
      setIsPlaying(true)
      setShowWidget(true)
    }
  }

  const handleCloseWidget = () => {
    setShowWidget(false)
    setCountdown(0)
    pauseSound()
    trackCustomEvent({
      eventCategory: "Audio",
      eventAction: "click",
      eventName: "close",
    })
  }

  const handlePrevious = () => {
    const currentTime = sound?.seek() ?? 0

    if (currentTime <= 3 && currentTrackIndex > 0) {
      goToTrack(currentTrackIndex - 1)
      trackCustomEvent({
        eventCategory: "Audio",
        eventAction: "click",
        eventName: "previous (previous track)",
      })
    } else {
      handleSeek(0)
      trackCustomEvent({
        eventCategory: "Audio",
        eventAction: "click",
        eventName: "previous (current track)",
      })
    }
  }

  const handleNext = () => {
    if (currentTrackIndex < playlist.length - 1) {
      trackCustomEvent({
        eventCategory: "Audio",
        eventAction: "click",
        eventName: "next",
      })
      goToTrack(currentTrackIndex + 1)
    } else {
      pauseSound()
      sound?.stop()
    }
  }

  const handleAutoplay = (enabled: boolean) => {
    setAutoplay(enabled)
    if (!enabled && countdown > 0) {
      setCountdown(0)
      setIsPlaying(false)
    }
  }

  const handlePlaybackSpeed = (speed: number) => {
    setPlaybackSpeed(speed)
    trackCustomEvent({
      eventCategory: "Audio",
      eventAction: "click",
      eventName: `speed (${speed})`,
    })
  }

  return (
    <>
      <TopOfPagePlayer
        duration={duration}
        startedPlaying={startedPlaying}
        isPlaying={isPlaying}
        isLoading={isLoading}
        handlePlayPause={handlePlayPause}
        timeRemaining={timeRemaining}
        className={className}
      />

      <Portal>
        <div
          className={cn(
            showWidget ? "block" : "hidden",
            isExpanded ? "bottom-4" : "bottom-0",
            "fixed right-auto left-1/2 z-10 -translate-x-1/2 sm:right-5 sm:left-auto sm:translate-x-0"
          )}
          data-testid="player-widget-modal"
        >
          <div className="relative">
            <PlayerWidget
              autoplay={autoplay}
              setAutoplay={handleAutoplay}
              isExpanded={isExpanded}
              setIsExpanded={setIsExpanded}
              title={
                countdown > 0 && playlist[currentTrackIndex + 1]
                  ? `${t(playlist[currentTrackIndex + 1].title)} in ${countdown}s`
                  : t(playlist[currentTrackIndex].title)
              }
              duration={duration}
              timeRemaining={timeRemaining}
              onSeek={handleSeek}
              isPlaying={isPlaying}
              isLoading={isLoading}
              handlePlayPause={handlePlayPause}
              handlePrevious={handlePrevious}
              handleNext={handleNext}
              playbackSpeed={playbackSpeed}
              handlePlaybackSpeed={handlePlaybackSpeed}
              handleCloseWidget={handleCloseWidget}
              currentTrackIndex={currentTrackIndex}
              totalTracks={playlist.length}
            />
          </div>
        </div>
      </Portal>
    </>
  )
}

export default ListenToPlayer
