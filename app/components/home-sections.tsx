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
    <article className="flex flex-col gap-3">
      <Media media={section.media} locale={locale} />
      <p className="text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap">
        {section.description[locale]}
      </p>
    </article>
  )
}

export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <div className="flex flex-col gap-12">
      {homeSections.map((section, index) => (
        <Section key={`${section.media.src}-${index}`} section={section} locale={locale} />
      ))}
    </div>
  )
}
