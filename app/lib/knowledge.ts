import { loader } from 'fumadocs-core/source'
import { defineDocs } from 'fumadocs-mdx/macro'
import type { Locale } from './locale'

const docsEn = defineDocs({ dir: 'content/docs' })
const docsZhCN = defineDocs({ dir: 'content/docs-zh-CN' })
const docsZhTW = defineDocs({ dir: 'content/docs-zh-TW' })
const changelog = defineDocs({ dir: 'content/changelog' })

export const docsByLocale = {
  en: loader(docsEn.toFumadocsSource(), { baseUrl: '/docs' }),
  'zh-CN': loader(docsZhCN.toFumadocsSource(), { baseUrl: '/docs' }),
  'zh-TW': loader(docsZhTW.toFumadocsSource(), { baseUrl: '/docs' }),
}

export const knowledge = {
  docs: docsByLocale.en,
  changelog: loader(changelog.toFumadocsSource(), {
    baseUrl: '/changelog',
    pageTree: { sort: { options: { numeric: true } } },
  }),
}

export type KnowledgeSection = keyof typeof knowledge
export type KnowledgeParams = { params: Promise<{ slug?: string[] }> }

export function getKnowledgePage(
  section: KnowledgeSection,
  slug: string[] | undefined,
  locale: Locale = 'en',
) {
  if (section === 'docs') {
    const localizedSource = docsByLocale[locale]
    const localizedPage = localizedSource.getPage(slug)
    if (localizedPage) {
      return { source: localizedSource, page: localizedPage, lang: locale }
    }

    if (locale !== 'en') {
      const fallbackPage = docsByLocale.en.getPage(slug)
      if (fallbackPage) {
        return { source: docsByLocale.en, page: fallbackPage, lang: 'en' as Locale }
      }
    }

    return null
  }

  const changelogSource = knowledge.changelog
  const changelogPage = changelogSource.getPage(slug)
  if (!changelogPage) return null
  return { source: changelogSource, page: changelogPage, lang: 'en' as Locale }
}
