import { loader } from 'fumadocs-core/source'
import { defineDocs } from 'fumadocs-mdx/macro'

const docs = defineDocs({ dir: 'content/docs' })
const changelog = defineDocs({ dir: 'content/changelog' })

export const knowledge = {
  docs: loader(docs.toFumadocsSource(), { baseUrl: '/docs' }),
  changelog: loader(changelog.toFumadocsSource(), {
    baseUrl: '/changelog',
    pageTree: { sort: { options: { numeric: true } } },
  }),
}

export type KnowledgeSection = keyof typeof knowledge
export type KnowledgeParams = { params: Promise<{ slug?: string[] }> }
