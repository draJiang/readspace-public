export const localeNames = {
  en: 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文（台灣）',
} as const

export type Locale = keyof typeof localeNames

export const defaultLocale: Locale = 'en'
export const localeCookie = 'quipu_locale'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.hasOwn(localeNames, value)
}

export function detectLocale(acceptLanguage: string | null): Locale {
  const preferences = (acceptLanguage ?? '')
    .split(',')
    .map((preference) => {
      const [tag, ...parameters] = preference.split(';').map((part) => part.trim())
      const quality = parameters.find((part) => part.startsWith('q='))
      return { tag, weight: quality === undefined ? 1 : Number(quality.slice(2)) }
    })
    .filter(({ weight }) => weight > 0 && weight <= 1)
    .sort((a, b) => b.weight - a.weight)

  for (const { tag } of preferences) {
    try {
      const { language, script, region } = new Intl.Locale(tag)
      if (language === 'en') return 'en'
      if (language === 'zh') {
        if (script === 'Hant') return 'zh-TW'
        if (script === 'Hans') return 'zh-CN'
        return region === 'TW' || region === 'HK' || region === 'MO' ? 'zh-TW' : 'zh-CN'
      }
    } catch {
      // Ignore wildcards and malformed language tags.
    }
  }

  return defaultLocale
}
