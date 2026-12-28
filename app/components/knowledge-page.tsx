import type { StaticImageData } from 'next/image'
import type { ImgHTMLAttributes } from 'react'
import type { Node } from 'fumadocs-core/page-tree'
import { findNeighbour } from 'fumadocs-core/page-tree'
import type { TOCItemType } from 'fumadocs-core/toc'
import { ArrowLeft, ArrowRight, BookOpen, List, ScrollText } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getKnowledgePage, type KnowledgeSection } from 'app/lib/knowledge'
import type { Locale } from 'app/lib/locale'
import { getRequestLocale } from 'app/lib/request-locale'
import { DocVideo } from './doc-video'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion'
import { Button } from './ui/button'
import './knowledge.css'

const sectionIcons = {
  docs: BookOpen,
  changelog: ScrollText,
}

const knowledgeCopy: Record<
  Locale,
  {
    docs: string
    changelog: string
    onThisPage: string
    previous: string
    next: string
    pagesLabel: (title: string) => string
    adjacentLabel: string
  }
> = {
  en: {
    docs: 'Docs',
    changelog: 'Changelog',
    onThisPage: 'On this page',
    previous: 'Previous',
    next: 'Next',
    pagesLabel: (title) => `${title} pages`,
    adjacentLabel: 'Adjacent pages',
  },
  'zh-CN': {
    docs: '文档',
    changelog: '更新日志',
    onThisPage: '本页目录',
    previous: '上一篇',
    next: '下一篇',
    pagesLabel: (title) => `${title}目录`,
    adjacentLabel: '相邻页面',
  },
  'zh-TW': {
    docs: '文件',
    changelog: '更新日誌',
    onThisPage: '本頁目錄',
    previous: '上一篇',
    next: '下一篇',
    pagesLabel: (title) => `${title}目錄`,
    adjacentLabel: '相鄰頁面',
  },
}

export async function knowledgeMetadata(
  section: KnowledgeSection,
  slug?: string[],
): Promise<Metadata> {
  const locale = section === 'docs' ? await getRequestLocale() : 'en'
  const resolved = getKnowledgePage(section, slug, locale)
  if (!resolved) notFound()

  return {
    title: resolved.page.data.title,
    description: resolved.page.data.description,
    alternates: { canonical: resolved.page.url },
  }
}

function PageTree({ nodes, current }: { nodes: Node[]; current: string }) {
  return (
    <ul className="grid gap-0.5">
      {nodes.map((node, index) => {
        const key = node.$id ?? (node.type === 'page' ? node.url : index)
        if (node.type === 'separator') {
          return (
            <li key={key} className="px-2 pt-3 pb-1 text-xs font-medium text-muted-foreground">
              {node.name}
            </li>
          )
        }

        if (node.type === 'folder') {
          const children = node.index ? [node.index, ...node.children] : node.children
          return (
            <li key={key}>
              {!node.index && (
                <div className="px-2 pt-3 pb-1 text-xs font-medium text-muted-foreground">
                  {node.name}
                </div>
              )}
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

function OnThisPage({
  toc,
  className,
  label,
}: {
  toc: TOCItemType[]
  className: string
  label: string
}) {
  if (toc.length === 0) return null

  return (
    <nav aria-label={label} className={className}>
      <p className="mb-2 text-sm font-medium">{label}</p>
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

function DocImage({
  src,
  alt,
  width,
  height,
  blurDataURL: _blurDataURL,
  blurWidth: _blurWidth,
  blurHeight: _blurHeight,
  ...rest
}: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src?: string | StaticImageData
  blurDataURL?: string
  blurWidth?: number
  blurHeight?: number
}) {
  const resolvedSrc = typeof src === 'string' ? src : src?.src
  if (!resolvedSrc) return null
  const resolvedWidth = width ?? (typeof src === 'object' ? src.width : undefined)
  const resolvedHeight = height ?? (typeof src === 'object' ? src.height : undefined)
  return (
    <img
      {...rest}
      src={resolvedSrc}
      alt={alt ?? ''}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={rest.loading ?? 'lazy'}
      decoding={rest.decoding ?? 'async'}
    />
  )
}

export async function KnowledgePage({
  section,
  slug,
}: {
  section: KnowledgeSection
  slug?: string[]
}) {
  const locale = section === 'docs' ? await getRequestLocale() : 'en'
  const resolved = getKnowledgePage(section, slug, locale)
  if (!resolved) notFound()

  const { source, page, lang } = resolved
  const labels = knowledgeCopy[lang]
  const title = labels[section]
  const SectionIcon = sectionIcons[section]

  const { body: Content, toc } = await page.data.load()
  const tree = source.getPageTree()
  const { previous, next } = findNeighbour(tree, page.url)
  const treeNavigation = (
    <nav aria-label={labels.pagesLabel(title)}>
      <PageTree nodes={tree.children} current={page.url} />
    </nav>
  )

  return (
    <div lang={lang} className="knowledge-shell">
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
            <OnThisPage toc={toc} label={labels.onThisPage} className="mt-3 border-t border-border pt-3" />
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
          <Content components={{ DocVideo, img: DocImage }} />
        </div>
        {(previous || next) && (
          <nav aria-label={labels.adjacentLabel} className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-5">
            {previous && (
              <Button asChild variant="outline" className="h-auto justify-start whitespace-normal p-3 text-left">
                <Link href={previous.url}>
                  <ArrowLeft aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-muted-foreground">{labels.previous}</span>
                    {previous.name}
                  </span>
                </Link>
              </Button>
            )}
            {next && (
              <Button asChild variant="outline" className="col-start-2 h-auto justify-end whitespace-normal p-3 text-right">
                <Link href={next.url}>
                  <span>
                    <span className="block text-xs text-muted-foreground">{labels.next}</span>
                    {next.name}
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            )}
          </nav>
        )}
      </article>

      <OnThisPage toc={toc} label={labels.onThisPage} className="knowledge-toc hidden xl:block" />
    </div>
  )
}
