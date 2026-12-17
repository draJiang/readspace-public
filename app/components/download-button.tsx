'use client'

import { Button } from './ui/button'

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
    <Button asChild variant="outline" size="sm" className="px-2 text-xs sm:px-3 sm:text-sm">
      <a
        href="/download"
        onClick={handleClick}
        data-gtm-event="download_click"
        data-location={location}
      >
         {label}
      </a>
    </Button>
  )
}
