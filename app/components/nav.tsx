'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
    <header className="site-header -ml-[8px] mb-16 tracking-tight">
      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 w-full"
        id="nav"
      >
        <div className="flex flex-wrap min-w-0">
          {navItems.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? (pathname === href ? 'page' : 'location') : undefined}
                className="site-nav-link transition-colors hover:text-neutral-800 dark:hover:text-neutral-200 py-1 px-2 m-1"
              >
                {label}
              </Link>
            )
          })}
        </div>
        <DownloadButton location="nav" />
      </nav>
    </header>
  )
}
