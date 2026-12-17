import { site } from 'app/config'
import type { Locale } from 'app/lib/locale'

export type ImagePreviewMessages = {
  title: string
  open: string
  description: string
  closeImage: string
  close: string
}

type Messages = {
  headline: string
  intro: string
  description: string
  openGraphLocale: string
  nav: {
    label: string
    home: string
    docs: string
    changelog: string
    pricing: string
  }
  download: string
  language: string
  rights: string
  legal: string
  privacy: string
  terms: string
  imagePreview: ImagePreviewMessages
}

export const messages: Record<Locale, Messages> = {
  en: {
    headline: 'A space to think.',
    intro: 'Read, connect ideas, and deepen your understanding in a flexible workspace built for thinking.',
    description: site.description,
    openGraphLocale: 'en_US',
    nav: { label: 'Main navigation', home: 'Home', docs: 'Docs', changelog: 'Changelog', pricing: 'Pricing' },
    download: 'Download',
    language: 'Language',
    rights: 'All rights reserved.',
    legal: 'Legal',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    imagePreview: {
      title: 'Image preview',
      open: 'Enlarge image',
      description: 'Enlarged view of the image. Press Escape or use the close button to return.',
      closeImage: 'Close enlarged image',
      close: 'Close',
    },
  },
  'zh-CN': {
    headline: '给思考一个空间。',
    intro: '在灵活的工作空间里阅读、连接想法，加深理解。',
    description: '在无限画布上阅读和整理知识，将高亮、图片与笔记相互连接。支持 macOS、Windows 和 Linux。',
    openGraphLocale: 'zh_CN',
    nav: { label: '主导航', home: '首页', docs: '文档', changelog: '更新日志', pricing: '价格' },
    download: '下载',
    language: '语言',
    rights: '保留所有权利。',
    legal: '法律信息',
    privacy: '隐私政策',
    terms: '服务条款',
    imagePreview: {
      title: '图片预览',
      open: '放大图片',
      description: '这是图片的放大视图。按 Esc 键或点击关闭按钮返回。',
      closeImage: '关闭放大图片',
      close: '关闭',
    },
  },
  'zh-TW': {
    headline: '給思考一個空間。',
    intro: '在靈活的工作空間裡閱讀、連結想法，加深理解。',
    description: '在無限畫布上閱讀與整理知識，將標註、圖片與筆記相互連結。支援 macOS、Windows 和 Linux。',
    openGraphLocale: 'zh_TW',
    nav: { label: '主要導覽', home: '首頁', docs: '文件', changelog: '更新紀錄', pricing: '價格' },
    download: '下載',
    language: '語言',
    rights: '保留所有權利。',
    legal: '法律資訊',
    privacy: '隱私權政策',
    terms: '服務條款',
    imagePreview: {
      title: '圖片預覽',
      open: '放大圖片',
      description: '這是圖片的放大檢視。按 Esc 鍵或點選關閉按鈕返回。',
      closeImage: '關閉放大圖片',
      close: '關閉',
    },
  },
}
