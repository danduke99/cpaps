'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSiteContent } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function ContactCTA({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,rgba(248,250,255,1),rgba(236,243,255,0.98))] py-20 text-slate-950 dark:bg-[linear-gradient(180deg,rgba(5,13,34,0.98),rgba(10,20,45,0.96))] dark:text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-0 h-72 w-72 rounded-full bg-brand-teal/16 blur-3xl dark:bg-brand-teal/12" />
        <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-accent-purple/14 blur-3xl dark:bg-accent-purple/18" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            {content.home.ctaTitle}
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-white/74">
            {content.home.ctaDescription}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full bg-linear-to-r from-accent-purple to-[#8b4df6] px-7 text-white hover:from-[#8b4df6] hover:to-accent-purple-deep"
          >
            <Link href={withLocale(locale, '/contact')}>
              {content.hero.primaryCta}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-full border-slate-300 bg-white/80 px-7 text-slate-900 shadow-sm hover:bg-white hover:text-slate-950 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:hover:text-white"
          >
            <a
              href={content.business.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              {content.hero.secondaryCta}
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
