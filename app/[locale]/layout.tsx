import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/src/lib/i18n'

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  return <div data-locale={locale as Locale}>{children}</div>
}
