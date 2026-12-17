import type { Metadata, ResolvingMetadata } from 'next'
import Image from 'next/image'
import { HomeSections } from 'app/components/home-sections'
import { site } from 'app/config'
import { messages } from 'app/home/messages'
import { getRequestLocale } from 'app/lib/request-locale'

export async function generateMetadata(
  _props: unknown,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const locale = await getRequestLocale()
  if (locale === 'en') return {}

  const { description, openGraphLocale } = messages[locale]
  const { openGraph, twitter } = await parent
  return {
    description,
    openGraph: { ...openGraph, description, locale: openGraphLocale },
    twitter: { ...twitter, description },
  }
}

export default async function Page() {
  const locale = await getRequestLocale()

  return (
    <section lang={locale}>
      <h1 className="mb-4 flex items-center gap-3 text-2xl font-semibold tracking-tighter">
        <Image
          src="/quipu.svg"
          alt=""
          aria-hidden="true"
          width={32}
          height={32}
          className="size-8 rounded-lg border border-black/5 dark:border-white/10 shadow-xs"
          priority
          unoptimized
        />
        <span>{site.name}</span>
      </h1>
      <p className="mb-8 text-neutral-800 dark:text-neutral-200">
        {messages[locale].intro}
      </p>
      <HomeSections locale={locale} />
    </section>
  )
}
