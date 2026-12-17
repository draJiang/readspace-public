import { ZoomableImage } from 'app/components/zoomable-image'
import { AutoplayVideo } from 'app/components/autoplay-video'
import { homeSections, type HomeMedia, type HomeSection } from 'app/home/content'
import { messages } from 'app/home/messages'
import type { Locale } from 'app/lib/locale'

function Media({ media, locale }: { media: HomeMedia; locale: Locale }) {
  if (media.type === 'video' && media.autoplay) {
    return <AutoplayVideo src={media.src} poster={media.poster} />
  }

  if (media.type === 'video') {
    return (
      <video
        className="w-full h-auto"
        src={media.src}
        poster={media.poster}
        controls
        playsInline
        preload="metadata"
      />
    )
  }

  return <ZoomableImage src={media.src} alt={media.alt?.[locale]} labels={messages[locale].imagePreview} />
}

function Section({ section, locale }: { section: HomeSection; locale: Locale }) {
  return (
    <article className="flex min-w-0 flex-col gap-4">
      <div className="overflow-hidden rounded-lg border border-border">
        <Media media={section.media} locale={locale} />
      </div>
      <p className="max-w-[var(--reading-width)] whitespace-pre-wrap leading-7 text-muted-foreground">
        {section.description[locale]}
      </p>
    </article>
  )
}

export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <div className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-2 md:mt-16">
      {homeSections.map((section, index) => (
        <Section key={`${section.media.src}-${index}`} section={section} locale={locale} />
      ))}
    </div>
  )
}
