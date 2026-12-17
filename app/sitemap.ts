import { getBlogPosts } from 'app/blog/utils'
import { siteUrl } from 'app/config'
import { knowledge } from 'app/lib/knowledge'

export const baseUrl = siteUrl

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }))

  let routes = ['', '/blog', '/pricing', '/privacy', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  const knowledgePages = Object.values(knowledge).flatMap((source) =>
    source.getPages().map((page) => ({ url: new URL(page.url, baseUrl).href }))
  )

  return [...routes, ...blogs, ...knowledgePages]
}
