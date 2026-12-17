import { cache } from 'react'
import { cookies, headers } from 'next/headers'
import { detectLocale, isLocale, localeCookie } from './locale'

export const getRequestLocale = cache(async () => {
  const saved = (await cookies()).get(localeCookie)?.value
  if (isLocale(saved)) return saved

  return detectLocale((await headers()).get('accept-language'))
})
