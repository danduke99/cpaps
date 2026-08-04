export const locales = ['en', 'es'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function getLocaleLabel(locale: Locale) {
  return locale === 'es' ? 'Español' : 'English'
}

export function withLocale(locale: Locale, path = '/') {
  if (path === '/') {
    return `/${locale}`
  }

  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`
}

export function stripLocaleFromPath(pathname: string) {
  const segments = pathname.split('/').filter(Boolean)

  if (segments.length > 0 && isLocale(segments[0])) {
    const remainder = segments.slice(1).join('/')
    return remainder ? `/${remainder}` : '/'
  }

  return pathname || '/'
}
