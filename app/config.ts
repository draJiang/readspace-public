/**
 * Quipu installation packages are published on GitHub Releases.
 * The nav Download link hits /download, which resolves releases/latest
 * on each click (versioned assets such as Quipu-macos-<version>.dmg).
 */
export const READSPACE_GITHUB = {
  owner: 'draJiang',
  repo: 'readspace-public',
} as const

/** Production site URL. Override with NEXT_PUBLIC_SITE_URL when deploying elsewhere. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://readspace-public.vercel.app'

export const site = {
  name: 'Quipu',
  title: 'Quipu',
  description:
    'Spatial reading and knowledge workspace on an infinite canvas. Connect highlights, images, and notes—download for macOS, Windows, and Linux.',
  keywords: [
    'Quipu',
    'reading',
    'knowledge workspace',
    'infinite canvas',
    'desktop app',
    'macOS',
    'Windows',
    'Linux',
  ],
} as const

/** Creem checkout for the Quipu lifetime license. */
export const QUIPU_CHECKOUT_URL =
  'https://www.creem.io/payment/prod_KD57MX1tfhAaMjIOe898N'

export const QUIPU_SUPPORT_EMAIL = 'jzlong666@gmail.com'

export const siteGithubUrl = `https://github.com/${READSPACE_GITHUB.owner}/${READSPACE_GITHUB.repo}`

export const readspaceReleasesUrl = `https://github.com/${READSPACE_GITHUB.owner}/${READSPACE_GITHUB.repo}/releases`

export const readspaceLatestReleaseUrl = `${readspaceReleasesUrl}/latest`

/** Optional fixed asset URL. When set, /download always redirects here. */
export const READSPACE_DOWNLOAD_URL_OVERRIDE =
  process.env.NEXT_PUBLIC_READSPACE_DOWNLOAD_URL

export function releaseAssetDownloadUrl(tag: string, filename: string): string {
  return `https://github.com/${READSPACE_GITHUB.owner}/${READSPACE_GITHUB.repo}/releases/download/${encodeURIComponent(tag)}/${encodeURIComponent(filename)}`
}

export const QUIPU_DEMO_URL =
  process.env.NEXT_PUBLIC_DEMO_URL || 'https://quipudemo.vercel.app'
