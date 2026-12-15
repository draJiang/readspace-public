'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

type QuipuDemoEmbedProps = {
  src: string
  mode?: 'embedded' | 'fullscreen'
}

export function QuipuDemoEmbed({
  src,
  mode = 'embedded',
}: QuipuDemoEmbedProps) {
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    if (mode !== 'embedded' || !fullscreen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [mode, fullscreen])

  if (mode === 'fullscreen') {
    return (
      <div className="fixed inset-0 bg-white dark:bg-neutral-950">
        <iframe
          src={src}
          title="Quipu interactive workspace"
          className="h-full w-full border-0"
        />
        <Link
          href="/"
          aria-label="Exit demo"
          className="fixed top-12 right-3 z-20 inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200/90 dark:border-neutral-800/90 bg-white/90 dark:bg-neutral-900/90 px-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 shadow-sm backdrop-blur-sm transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          Exit demo
        </Link>
      </div>
    )
  }

  return (
    <div className="mb-14 hidden md:block relative left-1/2 -translate-x-1/2 w-[min(1200px,calc(100vw-2rem))]">
      <div
        className={
          fullscreen
            ? 'fixed inset-0 z-50 h-screen w-screen bg-white dark:bg-neutral-950'
            : 'relative h-[min(780px,78vh)] min-h-[560px] w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-sm'
        }
      >
        <iframe
          src={src}
          title="Quipu interactive workspace"
          className="h-full w-full border-0"
        />
        <button
          type="button"
          onClick={() => setFullscreen((prev) => !prev)}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="absolute top-12 right-3 z-20 inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200/90 dark:border-neutral-800/90 bg-white/90 dark:bg-neutral-900/90 px-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-200 shadow-sm backdrop-blur-sm transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
        >
          {fullscreen ? 'Exit fullscreen' : 'Fullscreen'}
        </button>
      </div>
    </div>
  )
}
