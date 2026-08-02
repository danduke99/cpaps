import { notFound } from 'next/navigation'
import { ServicesPage } from '@/src/components/pages/public-pages'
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
  return buildMetadata(isLocale(locale) ? locale : 'en', 'services')
}

export default async function LocalizedServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  return (
    <ServicesPage
      locale={locale as Locale}
      content={getSiteContent(locale as Locale)}
    />
  )
}
