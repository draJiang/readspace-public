# Portfolio Blog Starter

This is a porfolio site template complete with a blog. Includes:

- MDX and Markdown support
- Optimized for SEO (sitemap, robots, JSON-LD schema)
- RSS Feed
- Dynamic OG images
- Syntax highlighting
- Tailwind v4
- Vercel Speed Insights / Web Analytics
- Geist font

## Demo

https://portfolio-blog-starter.vercel.app

## Configure the homepage

Edit `app/home/content.ts`. Each item is one media block (image or video) plus a localized `description`, rendered top-to-bottom on `/`. Provide English, Simplified Chinese, and Traditional Chinese (Taiwan) for captions and image descriptions.

```ts
export const homeSections = [
  {
    media: {
      type: 'image',
      src: '/media/shot.jpg',
      alt: { en: 'Project shot', 'zh-CN': '项目截图', 'zh-TW': '專案截圖' },
    },
    description: { en: 'A project screenshot.', 'zh-CN': '一张项目截图。', 'zh-TW': '一張專案截圖。' },
  },
  {
    media: {
      type: 'video',
      src: '/media/demo.mp4',
      poster: '/media/demo-poster.jpg',
    },
    description: { en: 'A product demo.', 'zh-CN': '产品演示。', 'zh-TW': '產品示範。' },
  },
]
```

Put local assets in `public/` (paths start with `/`), or use remote URLs.

## How to Use

You can choose from one of the following two methods to use this repository:

### One-Click Deploy

Deploy the example using [Vercel](https://vercel.com?utm_source=github&utm_medium=readme&utm_campaign=vercel-examples):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/examples/tree/main/solutions/blog&project-name=blog&repository-name=blog)

### Clone and Deploy

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [pnpm](https://pnpm.io/installation) to bootstrap the example:

```bash
pnpm create next-app --example https://github.com/vercel/examples/tree/main/solutions/blog blog
```

Then, run Next.js in development mode:

```bash
pnpm dev
```

Deploy it to the cloud with [Vercel](https://vercel.com/templates) ([Documentation](https://nextjs.org/docs/app/building-your-application/deploying)).

## Docs and changelog

The global navigation links to two Fumadocs MDX collections:

- `content/docs/` contains the product guides. Each MDX file needs a `title` in its frontmatter. Add a `description` for the page introduction and use level-two headings for the on-page contents. Edit `content/docs/meta.json` to group and order sidebar entries.
- `content/changelog/` contains the release notes. Add a versioned MDX file such as `v0.6.3.mdx` and update the latest release link in `index.mdx`. The sidebar lists release filenames in reverse natural order.

Use pnpm 8 with the repository lockfile. Run `pnpm dev` and visit `/docs` and `/changelog`. Run `pnpm build` to check MDX compilation and route generation before publishing.
