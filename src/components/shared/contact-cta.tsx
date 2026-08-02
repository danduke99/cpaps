'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  businessConfig,
  getContactValue,
  type Locale,
  type SiteContent,
  withLocale,
} from '@/src/lib/site-content'

interface ContactCTAProps {
  locale: Locale
  content: SiteContent
}

export function ContactCTA({ locale, content }: ContactCTAProps) {
  const whatsapp = getContactValue('whatsapp')

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-brand-teal/5 to-accent-purple/10 py-20 dark:from-slate-950 dark:via-slate-900 dark:to-brand-teal/10 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-accent-purple/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-teal/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {content.ctaSection.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {content.ctaSection.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group bg-accent-purple px-8 text-white hover:bg-accent-purple-deep"
          >
            <Link href={withLocale(locale, '/contact')}>
              {content.ctas.primary}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          {whatsapp ? (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group border-brand-deep-teal text-brand-deep-teal hover:bg-brand-teal/10"
            >
              <a
                href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                {content.ctas.secondaryWhatsapp}
              </a>
            </Button>
          ) : (
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group border-brand-deep-teal text-brand-deep-teal hover:bg-brand-teal/10"
            >
              <a href={`mailto:${businessConfig.contact.email}`}>
                <Mail className="mr-2 h-4 w-4" />
                {content.ctas.secondaryEmail}
              </a>
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
