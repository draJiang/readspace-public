import type { Node } from 'fumadocs-core/page-tree'
import { findNeighbour } from 'fumadocs-core/page-tree'
import type { TOCItemType } from 'fumadocs-core/toc'
import { ArrowLeft, ArrowRight, BookOpen, List, ScrollText } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { knowledge, type KnowledgeSection } from 'app/lib/knowledge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
import { Button } from './ui/button'
import { YouTubeEmbed } from './youtube-embed'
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
    <ul className="grid gap-0.5">
      {nodes.map((node, index) => {
        const key = node.$id ?? (node.type === 'page' ? node.url : index)
        if (node.type === 'separator') {
          return <li key={key} className="px-2 pt-3 pb-1 text-xs font-medium text-muted-foreground">{node.name}</li>
        }

        if (node.type === 'folder') {
          const children = node.index ? [node.index, ...node.children] : node.children
          return (
            <li key={key}>
              {!node.index && <div className="px-2 pt-3 pb-1 text-xs font-medium text-muted-foreground">{node.name}</div>}
              <div className="ml-2 border-l border-border pl-2">
                <PageTree nodes={children} current={current} />
              </div>
            </li>
          )
        }

        const active = node.url === current
        return (
          <li key={key}>
            <Button
              asChild
              variant={active ? 'secondary' : 'ghost'}
              size="sm"
              className="h-auto min-h-8 w-full justify-start whitespace-normal px-2 py-1.5 text-left"
            >
              <Link href={node.url} aria-current={active ? 'page' : undefined}>
                {node.name}
              </Link>
            </Button>
          </li>
        )
      })}
    </ul>
  )
}

function OnThisPage({ toc, className }: { toc: TOCItemType[]; className: string }) {
  if (toc.length === 0) return null

  return (
    <nav aria-label="On this page" className={className}>
      <p className="mb-2 text-sm font-medium">On this page</p>
      <ul className="grid gap-1 text-sm">
        {toc.map((item) => (
          <li key={item.url} style={{ paddingInlineStart: Math.max(0, item.depth - 2) * 12 }}>
            <a
              href={item.url}
              className="inline-block py-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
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
      <aside className="knowledge-sidebar hidden min-w-0 border-r border-border pr-4 md:block">
        <div className="mb-3 flex items-center gap-2 px-2 text-sm font-semibold">
          <SectionIcon className="size-4 text-muted-foreground" aria-hidden="true" />
          {title}
        </div>
        {treeNavigation}
      </aside>

      <Accordion key={page.url} className="knowledge-mobile mb-6 md:hidden">
        <AccordionItem value="contents">
          <AccordionTrigger className="hover:no-underline">
            <span className="flex items-center gap-2">
              <List className="size-4 text-muted-foreground" aria-hidden="true" />
              {title}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            {treeNavigation}
            <OnThisPage toc={toc} className="mt-3 border-t border-border pt-3" />
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <article className="reading-column knowledge-article min-w-0">
        <header className="mb-6">
          <h1 className="page-title">{page.data.title}</h1>
          {page.data.description && (
            <p className="mt-3 text-base leading-7 text-muted-foreground sm:text-lg">{page.data.description}</p>
          )}
        </header>
        <div className="prose">
          <Content components={{ YouTube: YouTubeEmbed }} />
        </div>
        {(previous || next) && (
          <nav aria-label="Adjacent pages" className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-5">
            {previous && (
              <Button asChild variant="outline" className="h-auto justify-start whitespace-normal p-3 text-left">
                <Link href={previous.url}>
                  <ArrowLeft aria-hidden="true" />
                  <span><span className="block text-xs text-muted-foreground">Previous</span>{previous.name}</span>
                </Link>
              </Button>
            )}
            {next && (
              <Button asChild variant="outline" className="col-start-2 h-auto justify-end whitespace-normal p-3 text-right">
                <Link href={next.url}>
                  <span><span className="block text-xs text-muted-foreground">Next</span>{next.name}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            )}
          </nav>
        )}
      </article>

      <OnThisPage toc={toc} className="knowledge-toc hidden xl:block" />
    </div>
  )
}
