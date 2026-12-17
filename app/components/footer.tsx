import Link from 'next/link'
import { site } from 'app/config'
import { messages } from 'app/home/messages'
import type { Locale } from 'app/lib/locale'
import { DownloadButton } from './download-button'
import { LanguageSelect } from './language-select'

export default function Footer({ locale }: { locale: Locale }) {
  const copy = messages[locale]

  return (
    <footer className="mb-16">
      <div className="mt-8 space-y-3">
        <div className="min-w-0 space-y-2">
          <p className="text-neutral-600 dark:text-neutral-300">
            © {new Date().getFullYear()} {site.name}. {copy.rights}
          </p>
          <nav
            aria-label={copy.legal}
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-600 dark:text-neutral-300"
          >
            <Link
              href="/privacy"
              className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
            >
              {copy.privacy}
            </Link>
            <Link
              href="/terms"
              className="transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
            >
              {copy.terms}
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <LanguageSelect locale={locale} label={copy.language} />
          <DownloadButton location="footer" label={copy.download} />
        </div>
      </div>
    </footer>
  )
}
