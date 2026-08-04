'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ServiceCard } from '@/src/components/shared/service-card'
import { getSiteContent } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function ServicesPreview({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)
  const previewServices = content.services.slice(0, 3)

  return (
    <SectionContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-teal">
          {content.home.servicesEyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {content.home.servicesTitle}
        </h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {content.home.servicesDescription}
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {previewServices.map((service, index) => (
          <ServiceCard
            key={service.id}
            locale={locale}
            service={service}
            ctaLabel={content.servicesPage.cardCta}
            index={index}
          />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-full border-accent-purple/40 bg-background text-foreground hover:bg-accent-purple hover:text-white"
        >
          <Link href={withLocale(locale, '/services')}>
            {content.home.servicesCta}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </SectionContainer>
  )
}
