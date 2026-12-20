'use client'

import { useTransition } from 'react'
import { ChevronDown, Globe } from 'lucide-react'
import { localeNames, type Locale } from 'app/lib/locale'
import { setLocale } from 'app/lib/set-locale'

export function LanguageSelect({ locale, label }: { locale: Locale; label: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className="relative inline-flex shrink-0 items-center">
      <Globe
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 text-muted-foreground"
      />
      <select
        aria-label={label}
        className="h-8 cursor-pointer appearance-none rounded-md border border-border bg-background pr-8 pl-8 text-xs font-medium text-foreground shadow-xs transition-all outline-none hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 sm:text-sm dark:border-input dark:bg-input/30 dark:hover:bg-input/50"
        value={locale}
        disabled={isPending}
        onChange={(event) => {
          const selected = event.currentTarget.value
          startTransition(() => setLocale(selected))
        }}
      >
        {Object.entries(localeNames).map(([value, name]) => (
          <option key={value} lang={value} value={value}>{name}</option>
        ))}
      </select>
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 text-muted-foreground"
      />
    </div>
  )
}
