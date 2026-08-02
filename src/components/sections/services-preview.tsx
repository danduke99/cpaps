'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ServiceCard } from '@/src/components/shared/service-card'
import { type Locale, type SiteContent, withLocale } from '@/src/lib/site-content'

interface ServicesPreviewProps {
  locale: Locale
  content: SiteContent
}

export function ServicesPreview({ locale, content }: ServicesPreviewProps) {
  const previewServices = content.services.slice(0, 3)

  return (
    <SectionContainer className="bg-muted/30 dark:bg-slate-950/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
          {content.servicesSection.eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {content.servicesSection.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {content.servicesSection.description}
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {previewServices.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            locale={locale}
            ctaLabel={content.ctas.primary}
            index={index}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-12 text-center"
      >
        <Button
          asChild
          size="lg"
          variant="outline"
          className="group border-accent-purple text-accent-purple hover:bg-accent-purple hover:text-white"
        >
          <Link href={withLocale(locale, '/services')}>
            {content.ctas.viewAllServices}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </motion.div>
    </SectionContainer>
  )
}
