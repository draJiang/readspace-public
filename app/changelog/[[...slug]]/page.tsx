import { KnowledgePage, knowledgeMetadata } from 'app/components/knowledge-page'
import { knowledge, type KnowledgeParams } from 'app/lib/knowledge'

export function generateStaticParams() {
  return knowledge.changelog.generateParams()
}

export async function generateMetadata({ params }: KnowledgeParams) {
  return knowledgeMetadata('changelog', (await params).slug)
}

export default async function Page({ params }: KnowledgeParams) {
  return <KnowledgePage section="changelog" slug={(await params).slug} />
}
