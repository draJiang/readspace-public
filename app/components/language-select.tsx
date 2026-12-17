'use client'

import { useTransition } from 'react'
import { Globe } from 'lucide-react'
import { localeNames, type Locale } from 'app/lib/locale'
import { setLocale } from 'app/lib/set-locale'

export function LanguageSelect({ locale, label }: { locale: Locale; label: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className="relative shrink-0">
      <Globe size={14} aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2" />
      <select
        aria-label={label}
        className="cursor-pointer rounded-md border border-neutral-300 bg-transparent py-1 pl-8 pr-2.5 text-sm tracking-tight dark:border-neutral-700 disabled:opacity-60"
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
    </div>
  )
}
