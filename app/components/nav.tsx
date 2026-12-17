'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from './ui/button'
import { DownloadButton } from './download-button'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/docs', label: 'Docs' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/pricing', label: 'Pricing' },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <nav
        aria-label="Main navigation"
        className="site-container flex min-h-16 items-center justify-between gap-1"
        id="nav"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-0.5">
          {navItems.map(({ href, label }) => {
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
                  {label}
                </Link>
              </Button>
            )
          })}
        </div>
        <DownloadButton location="nav" />
      </nav>
    </header>
  )
}
