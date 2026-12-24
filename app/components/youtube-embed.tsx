function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim()
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed

  try {
    const parsed = new URL(trimmed)
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0]
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
    }
    if (parsed.hostname.endsWith('youtube.com') || parsed.hostname.endsWith('youtube-nocookie.com')) {
      const v = parsed.searchParams.get('v')
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v

      const match = parsed.pathname.match(/^\/(?:embed|shorts)\/([a-zA-Z0-9_-]{11})/)
      if (match) return match[1]
    }
  } catch {
    return null
  }

  return null
}

type YouTubeEmbedProps = {
  url?: string
  id?: string
  title?: string
}

export function YouTubeEmbed({ url, id, title = 'YouTube video' }: YouTubeEmbedProps) {
  const videoId = extractYouTubeId(id ?? url ?? '')
  if (!videoId) return null

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`

  return (
    <div className="my-6 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="block size-full border-0"
      />
    </div>
  )
}
