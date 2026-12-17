import type { Locale } from 'app/lib/locale'

export type HomeMedia =
  | {
      type: 'image'
      src: string
      alt?: Record<Locale, string>
    }
  | {
      type: 'video'
      src: string
      poster?: string
      /** Muted loop; plays only while in viewport. */
      autoplay?: boolean
    }

export type HomeSection = {
  media: HomeMedia
  description: Record<Locale, string>
}

/**
 * Homepage content. Add / edit / reorder items here.
 * Put local files under `public/` (e.g. `/media/shot.jpg`) or use remote URLs.
 */
export const homeSections: HomeSection[] = [
  {
    media: {
      type: 'video',
      src: '/media/quipu-workspace.mp4',
      poster: '/media/quipu-workspace-poster.jpg',
      autoplay: true,
    },
    description: {
      en: 'Read EPUBs and PDFs, highlight passages, and organize your ideas on a whiteboard—bringing in your existing knowledge to build deeper understanding.',
      'zh-CN': '阅读 EPUB 和 PDF，为段落添加高亮，在白板上整理思路，并将新内容与已有知识联系起来，加深理解。',
      'zh-TW': '閱讀 EPUB 和 PDF、標註段落，在白板上整理想法，並將新內容與既有知識連結起來，加深理解。',
    },
  },
  {
    media: {
      type: 'video',
      src: '/media/boox-sync.mp4',
      poster: '/media/boox-sync-poster.jpg',
    },
    description: {
      en: 'Integrates with third-party e-readers (currently supporting BOOX) to sync your reading progress and highlights seamlessly across devices.',
      'zh-CN': '与第三方电子阅读器集成（目前支持 BOOX），可在不同设备间同步阅读进度和高亮。',
      'zh-TW': '可與第三方電子書閱讀器整合（目前支援 BOOX），在不同裝置間同步閱讀進度與標註。',
    },
  },
  {
    media: {
      type: 'image',
      src: '/media/quipu-local-files.png',
      alt: {
        en: 'Quipu whiteboard alongside an Obsidian canvas sharing local Markdown files',
        'zh-CN': 'Quipu 白板和 Obsidian 画布并排显示，共用本地 Markdown 文件',
        'zh-TW': 'Quipu 白板與 Obsidian 畫布並排顯示，共用本機 Markdown 檔案',
      },
    },
    description: {
      en: 'Built around Obsidian\'s "file over app" philosophy—all your data is stored locally in open formats like Markdown, so it works seamlessly alongside Obsidian.\n\nNo data tracking. AI is off by default and only enabled when you provide your own API key.',
      'zh-CN': '遵循 Obsidian 的「文件优先于应用」理念。所有数据都以 Markdown 等开放格式保存在本地，可与 Obsidian 搭配使用。\n\n不追踪用户数据。AI 功能默认关闭，仅在你提供自己的 API 密钥后启用。',
      'zh-TW': '遵循 Obsidian 的「檔案優先於應用程式」理念。所有資料皆以 Markdown 等開放格式儲存在本機，可與 Obsidian 搭配使用。\n\n不追蹤使用者資料。AI 功能預設關閉，只有在你提供自己的 API 金鑰後才會啟用。',
    },
  },
]
