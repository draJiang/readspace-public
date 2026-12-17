'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { messages } from 'app/home/messages'
import { Button } from './ui/button'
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
    <header className="site-header">
      <nav
        aria-label={labels.label}
        className="site-container flex min-h-16 items-center justify-between gap-1"
        id="nav"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-0.5">
          {navItems.map(({ href, key }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
            return (
              <Button
                key={href}
                variant={active ? 'secondary' : 'ghost'}
                size="sm"
                asChild
                className="px-1.5 text-xs sm:px-2.5 sm:text-sm"
              >
                <Link
                  href={href}
                  aria-current={active ? (pathname === href ? 'page' : 'location') : undefined}
                >
                  {labels[key]}
                </Link>
              </Button>
            )
          })}
        </div>
        <DownloadButton location="nav" label={downloadLabel} />
      </nav>
    </header>
  )
}
