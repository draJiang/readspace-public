type DocVideoProps = {
  src: string
  poster?: string
  title?: string
}

/** Responsive native HTML5 video player for demo clips in docs MDX. */
export function DocVideo({ src, poster, title }: DocVideoProps) {
  return (
    <div className="my-6 w-full overflow-hidden rounded-xl border border-border bg-black">
      <video
        src={src}
        poster={poster}
        aria-label={title}
        controls
        playsInline
        preload="metadata"
        className="block w-full"
      />
    </div>
  )
}
