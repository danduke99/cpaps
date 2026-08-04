import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { SiteHeader } from '@/src/components/layout/site-header'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ServiceCard } from '@/src/components/shared/service-card'
import { getSiteContent } from '@/src/lib/site-content'
import { isLocale } from '@/src/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  if (!isLocale(locale)) {
    return {}
  }

  const content = getSiteContent(locale)

  return {
    title: content.servicesPage.meta.title,
    description: content.servicesPage.meta.description,
  }
}

export default async function ServicesLocalePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const content = getSiteContent(locale)

  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <PageHero
          locale={locale}
          title={content.servicesPage.heroTitle}
          subtitle={content.servicesPage.heroEyebrow}
          description={content.servicesPage.heroDescription}
        />
        <SectionContainer>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {content.services.map((service, index) => (
              <ServiceCard
                key={service.id}
                locale={locale}
                service={service}
                ctaLabel={content.servicesPage.cardCta}
                index={index}
              />
            ))}
          </div>
        </SectionContainer>
        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
