'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ServiceCard } from '@/src/components/shared/service-card'
import { services } from '@/src/lib/site-data'

export function ServicesPreview() {
  // Show only first 3 services on homepage
  const previewServices = services.slice(0, 3)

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
          What We Do
        </p>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          Our Services
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Comprehensive accounting and professional services tailored to help your
          business succeed.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {previewServices.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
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
          <Link href="/services">
            View All Services
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </motion.div>
    </SectionContainer>
  )
}
