'use client'

import { Download } from 'lucide-react'

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>
    gtag?: (...args: unknown[]) => void
  }
}

export type DownloadLocation = 'nav' | 'footer'

export function DownloadButton({ location, label }: { location: DownloadLocation; label: string }) {
  const handleClick = () => {
    if (typeof window === 'undefined') return

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'download_click', {
        event_category: 'engagement',
        event_label: location,
        location,
        transport_type: 'beacon',
      })
    } else {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: 'download_click',
        location,
      })
    }
  }

  return (
    <a
      href="/download"
      onClick={handleClick}
      data-gtm-event="download_click"
      data-location={location}
      className="inline-flex items-center gap-1.5 shrink-0 transition-all hover:text-neutral-800 dark:hover:text-neutral-200 border border-neutral-300 dark:border-neutral-700 rounded-md py-1 px-2.5 m-1 text-sm tracking-tight"
    >
      <Download size={14} aria-hidden="true" /> {label}
    </a>
  )
}
