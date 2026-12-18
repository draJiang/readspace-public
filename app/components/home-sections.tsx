import { ZoomableImage } from 'app/components/zoomable-image'
import { AutoplayVideo } from 'app/components/autoplay-video'
import { HomeVideo } from 'app/components/home-video'
import { homeSections, type HomeMedia, type HomeSection } from 'app/home/content'
import { messages } from 'app/home/messages'
import type { Locale } from 'app/lib/locale'
import styles from './home-sections.module.css'

const playLabels: Record<Locale, string> = {
  en: 'Play video',
  'zh-CN': '播放视频',
  'zh-TW': '播放影片',
}

function Media({ media, locale }: { media: HomeMedia; locale: Locale }) {
  if (media.type === 'video' && media.autoplay) {
    return <AutoplayVideo src={media.src} poster={media.poster} />
  }

  if (media.type === 'video') {
    return <HomeVideo src={media.src} poster={media.poster} playLabel={playLabels[locale]} />
  }

  return <ZoomableImage src={media.src} alt={media.alt?.[locale]} labels={messages[locale].imagePreview} />
}

function Section({ section, locale }: { section: HomeSection; locale: Locale }) {
  return (
    <article className={styles.card}>
      <div className="px-1">
        <h2 className="text-xl font-semibold tracking-tight">{section.title[locale]}</h2>
        <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
          {section.description[locale]}
        </p>
      </div>
      <div className={styles.media}>
        <Media media={section.media} locale={locale} />
      </div>
    </article>
  )
}

export function HomeSections({ locale }: { locale: Locale }) {
  return (
    <div className={`${styles.grid} mt-12 md:mt-16`}>
      {homeSections.map((section) => (
        <Section key={section.media.src} section={section} locale={locale} />
      ))}
    </div>
  )
}
