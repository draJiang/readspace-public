import type { Node } from 'fumadocs-core/page-tree'
import { findNeighbour } from 'fumadocs-core/page-tree'
import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, List, ScrollText } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { knowledge, type KnowledgeSection } from 'app/lib/knowledge'
import './knowledge.css'

const sections = {
  docs: { title: 'Docs', icon: BookOpen },
  changelog: { title: 'Changelog', icon: ScrollText },
}

export function knowledgeMetadata(section: KnowledgeSection, slug?: string[]): Metadata {
  const page = knowledge[section].getPage(slug)
  if (!page) notFound()

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: page.url },
  }
}

function PageTree({ nodes, current }: { nodes: Node[]; current: string }) {
  return (
    <ul className="knowledge-tree">
      {nodes.map((node, index) => {
        const key = node.$id ?? (node.type === 'page' ? node.url : index)
        if (node.type === 'separator') {
          return <li key={key} className="knowledge-tree-label">{node.name}</li>
        }

        if (node.type === 'folder') {
          const children = node.index ? [node.index, ...node.children] : node.children
          return (
            <li key={key}>
              {!node.index && <div className="knowledge-tree-label">{node.name}</div>}
              <PageTree nodes={children} current={current} />
            </li>
          )
        }

        return (
          <li key={key}>
            <Link href={node.url} aria-current={node.url === current ? 'page' : undefined}>
              {node.name}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export async function KnowledgePage({
  section,
  slug,
}: {
  section: KnowledgeSection
  slug?: string[]
}) {
  const source = knowledge[section]
  const page = source.getPage(slug)
  if (!page) notFound()

  const { body: Content, toc } = await page.data.load()
  const tree = source.getPageTree()
  const { previous, next } = findNeighbour(tree, page.url)
  const { title, icon: SectionIcon } = sections[section]
  const treeNavigation = (
    <nav aria-label={`${title} pages`}>
      <PageTree nodes={tree.children} current={page.url} />
    </nav>
  )

  return (
    <div className="knowledge-shell">
      <aside className="knowledge-sidebar">
        <div className="knowledge-section"><SectionIcon size={16} aria-hidden="true" />{title}</div>
        {treeNavigation}
      </aside>

      <details className="knowledge-mobile">
        <summary><List size={16} aria-hidden="true" />{title}<ChevronDown size={16} aria-hidden="true" /></summary>
        {treeNavigation}
        {toc.length > 0 && (
          <nav aria-label="On this page" className="knowledge-mobile-toc">
            <p>On this page</p>
            {toc.map((item) => <a key={item.url} href={item.url}>{item.title}</a>)}
          </nav>
        )}
      </details>

      <article className="knowledge-article">
        <header>
          <h1>{page.data.title}</h1>
          {page.data.description && <p>{page.data.description}</p>}
        </header>
        <div className="prose knowledge-prose">
          <Content />
        </div>
        {(previous || next) && (
          <nav aria-label="Adjacent pages" className="knowledge-pagination">
            {previous && (
              <Link href={previous.url}><ArrowLeft size={16} aria-hidden="true" /><span><small>Previous</small>{previous.name}</span></Link>
            )}
            {next && (
              <Link href={next.url} className="knowledge-next"><span><small>Next</small>{next.name}</span><ArrowRight size={16} aria-hidden="true" /></Link>
            )}
          </nav>
        )}
      </article>

      {toc.length > 0 && (
        <nav aria-label="On this page" className="knowledge-toc">
          <p>On this page</p>
          <ul>
            {toc.map((item) => (
              <li key={item.url} style={{ paddingInlineStart: Math.max(0, item.depth - 2) * 12 }}>
                <a href={item.url}>{item.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  )
}
