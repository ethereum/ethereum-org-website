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
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(index)
  const [countdown, setCountdown] = useState(0)
  const [isExpanded, setIsExpanded] = useState(true)
  // Howler queues calls made while play() is starting and may never run them,
  // so seek and pause wait for the play event instead
  const isStarting = useRef(false)
  const pendingSeek = useRef<number | null>(null)
  const duration = sound?.duration() ?? 0

  useEffect(() => {
    setShowFeedbackWidget(!showWidget)
    return () => setShowFeedbackWidget(true)
  }, [showWidget, setShowFeedbackWidget])

  const goToTrack = (trackIndex: number) => {
    setCountdown(0)
    setSound(null)
    setCurrentTrackIndex(trackIndex)
  }

  const startSound = (howl: Howl) => {
    if (isStarting.current) return
    isStarting.current = true
    howl.play()
  }

  const pauseSound = () => {
    setIsPlaying(false)
    if (!isStarting.current) sound?.pause()
  }

  const handleSeek = (time: number) => {
    if (!sound) return
    // During the countdown the track has ended: resume it instead of moving on
    setCountdown(0)
    setTimeRemaining(duration - time)
    if (isStarting.current) {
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
    if (!isPlaying) howl.pause()
    if (howl.rate() !== playbackSpeed) howl.rate(playbackSpeed)
    if (time !== null) handleSeek(time)
  })

  const onPlaybackError = useEffectEvent(() => {
    resetStart()
    setIsPlaying(false)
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
    // Guard clause to prevent accessing playlist when empty
    if (!playlist.length || currentTrackIndex === -1) return

    // Howler queues its events, so one can still arrive after off()
    let isCurrent = true
    const ifCurrent = (callback: () => void) => () => {
      if (isCurrent) callback()
    }

    const audioPlayer = new Howl({
      src: [playlist[currentTrackIndex].audioFile],
      html5: true,
      preload: "metadata",
      onload: ifCurrent(() => {
        setSound(audioPlayer)
        setTimeRemaining(audioPlayer.duration())
      }),
      onplay: ifCurrent(() => onStarted(audioPlayer)),
      onloaderror: ifCurrent(() => onPlaybackError()),
      onplayerror: ifCurrent(() => onPlaybackError()),
      onend: ifCurrent(() => onTrackEnd()),
    })

    return () => {
      isCurrent = false
      // Unloading aborts a pending play(), whose error must not reach the next track
      audioPlayer.off()
      audioPlayer.unload()
      resetStart()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTrackIndex])

  useEffect(() => {
    // A track that loads while playing (skipped to or auto-advanced) starts itself
    if (sound && isPlaying) {
      startSound(sound)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sound])

  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null

    if (isPlaying && sound) {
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
  }, [isPlaying, sound, duration])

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
    } else if (sound) {
      startSound(sound)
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
      setTimeRemaining(sound.duration() - sound.seek())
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
      sound?.stop()
      setIsPlaying(false)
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
