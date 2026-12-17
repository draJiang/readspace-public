import { KnowledgePage, knowledgeMetadata } from 'app/components/knowledge-page'
import { knowledge, type KnowledgeParams } from 'app/lib/knowledge'

export function generateStaticParams() {
  return knowledge.docs.generateParams()
}

export async function generateMetadata({ params }: KnowledgeParams) {
  return knowledgeMetadata('docs', (await params).slug)
}

export default async function Page({ params }: KnowledgeParams) {
  return <KnowledgePage section="docs" slug={(await params).slug} />
}
