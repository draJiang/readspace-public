'use client'

import { useEffect, useRef } from 'react'

/** Muted looping video that plays only while visible in the viewport. */
export function AutoplayVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className="block size-full object-contain"
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
    />
  )
}
