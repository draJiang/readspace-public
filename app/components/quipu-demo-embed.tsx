'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from './ui/button'

type QuipuDemoEmbedProps = {
  src: string
  mode?: 'embedded' | 'fullscreen'
}

export function QuipuDemoEmbed({ src, mode = 'embedded' }: QuipuDemoEmbedProps) {
  const standalone = mode === 'fullscreen'

  useEffect(() => {
    if (!standalone) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [standalone])

  return (
    <div
      className={standalone
        ? 'fixed inset-0 z-50 overflow-auto bg-background'
        : 'hidden h-[clamp(300px,56vw,720px)] overflow-hidden rounded-xl border border-border bg-background shadow-lg md:block'}
    >
      <iframe
        src={src}
        title="Quipu interactive workspace"
        loading={standalone ? 'eager' : 'lazy'}
        className={standalone ? 'block h-full w-full min-w-[720px] border-0' : 'block h-full w-full border-0'}
      />
      {standalone && (
        <Button asChild variant="outline" size="sm" className="fixed right-3 top-12">
          <Link href="/"><X aria-hidden="true" /> Exit demo</Link>
        </Button>
      )}
    </div>
  )
}
