import { notFound } from 'next/navigation'
import { ContactPage } from '@/src/components/pages/public-pages'
import {
  buildMetadata,
  getSiteContent,
  isLocale,
  type Locale,
} from '@/src/lib/site-content'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return buildMetadata(isLocale(locale) ? locale : 'en', 'contact')
}

export default async function LocalizedContactPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  return (
    <ContactPage
      locale={locale as Locale}
      content={getSiteContent(locale as Locale)}
    />
  )
}
