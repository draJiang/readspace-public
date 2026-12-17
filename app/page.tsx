import type { Metadata, ResolvingMetadata } from 'next'
import { HomeSections } from 'app/components/home-sections'
import { QuipuDemoEmbed } from 'app/components/quipu-demo-embed'
import { QUIPU_DEMO_URL } from 'app/config'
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
      <h1 className="page-title mb-4 text-center">{messages[locale].headline}</h1>
      <p className="mx-auto mb-10 max-w-[54ch] text-balance text-center text-lg leading-7 text-muted-foreground">
        {messages[locale].intro}
      </p>
      <QuipuDemoEmbed src={QUIPU_DEMO_URL} />
      <HomeSections locale={locale} />
    </section>
  )
}
