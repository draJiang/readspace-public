'use client'

import { PlayIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function HomeVideo({
  src,
  poster,
  playLabel,
}: {
  src: string
  poster?: string
  playLabel: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [showPlayButton, setShowPlayButton] = useState(false)

  useEffect(() => {
    setShowPlayButton(true)
  }, [])

  async function play() {
    const video = videoRef.current
    if (!video) return

    video.controls = true
    video.focus()
    setShowPlayButton(false)
    try {
      await video.play()
    } catch {
      // Keep the browser's playback controls available if playback is blocked.
    }
  }

  return (
    <>
      <video
        ref={videoRef}
        className="block size-full object-contain"
        src={src}
        poster={poster}
        controls={!showPlayButton}
        playsInline
        preload="metadata"
        tabIndex={showPlayButton ? -1 : 0}
      />
      {showPlayButton && (
        <button
          type="button"
          aria-label={playLabel}
          onClick={play}
          className="absolute top-1/2 left-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-neutral-950/80 text-white hover:bg-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <PlayIcon aria-hidden="true" className="ml-0.5 size-6 fill-current" />
        </button>
      )}
    </>
  )
}
