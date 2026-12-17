import Link from 'next/link'
import { site } from 'app/config'
import { DownloadButton } from './download-button'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="site-container flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-6 sm:py-8">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="flex shrink-0 gap-x-4 text-sm whitespace-nowrap text-muted-foreground"
          >
            <Link
              href="/privacy"
              className="transition-all hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-all hover:text-foreground"
            >
              Terms of Service
            </Link>
          </nav>
        </div>
        <DownloadButton location="footer" />
      </div>
    </footer>
  )
}
