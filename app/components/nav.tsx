'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { messages } from 'app/home/messages'
import { DownloadButton } from './download-button'

const navItems = [
  { href: '/', key: 'home' },
  { href: '/docs', key: 'docs' },
  { href: '/changelog', key: 'changelog' },
  { href: '/pricing', key: 'pricing' },
] as const

export function Navbar({
  labels,
  downloadLabel,
}: {
  labels: (typeof messages)['en']['nav']
  downloadLabel: string
}) {
  const pathname = usePathname()

  return (
    <header className="site-header -ml-[8px] mb-16 tracking-tight">
      <nav
        aria-label={labels.label}
        className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 w-full"
        id="nav"
      >
        <div className="flex flex-wrap min-w-0">
          {navItems.map(({ href, key }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? (pathname === href ? 'page' : 'location') : undefined}
                className="site-nav-link transition-colors hover:text-neutral-800 dark:hover:text-neutral-200 py-1 px-2 m-1"
              >
                {labels[key]}
              </Link>
            )
          })}
        </div>
        <DownloadButton location="nav" label={downloadLabel} />
      </nav>
    </header>
  )
}
