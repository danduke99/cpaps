import { notFound } from 'next/navigation'
import {
  getSiteContent,
  isLocale,
  locales,
  type Locale,
} from '@/src/lib/site-content'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const content = getSiteContent(locale as Locale)

  return (
    <div lang={locale} data-locale={locale}>
      {children}
      <span className="sr-only">{content.metadata.siteTitle}</span>
    </div>
  )
}
