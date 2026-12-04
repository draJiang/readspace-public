import { site } from 'app/config'
import { DownloadButton } from './download-button'

export default function Footer() {
  return (
    <footer className="mb-16">
      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="min-w-0 text-neutral-600 dark:text-neutral-300">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <DownloadButton location="footer" />
      </div>
    </footer>
  )
}
