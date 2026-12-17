import Link from 'next/link'
import { site } from 'app/config'
import { DownloadButton } from './download-button'

export default function Footer() {
  return (
    <footer className="mb-16">
      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 space-y-2">
          <p className="text-neutral-600 dark:text-neutral-300">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-300"
          >
            <Link
              href="/privacy"
              className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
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
