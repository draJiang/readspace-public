import Link from 'next/link'
import { site } from 'app/config'
import { messages } from 'app/home/messages'
import type { Locale } from 'app/lib/locale'
import { DownloadButton } from './download-button'
import { LanguageSelect } from './language-select'

export default function Footer({ locale }: { locale: Locale }) {
  const copy = messages[locale]

  return (
    <footer className="border-t border-border">
      <div className="site-container flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-6 sm:py-8">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-6 gap-y-2">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} {site.name}. {copy.rights}
          </p>
          <nav
            aria-label={copy.legal}
            className="flex shrink-0 gap-x-4 text-sm whitespace-nowrap text-muted-foreground"
          >
            <Link
              href="/privacy"
              className="transition-all hover:text-foreground"
            >
              {copy.privacy}
            </Link>
            <Link
              href="/terms"
              className="transition-all hover:text-foreground"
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
