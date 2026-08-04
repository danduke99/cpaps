'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ServiceEstimator } from '@/src/components/shared/service-estimator'
import { getSiteContent } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function InteractiveHero({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

  return (
    <section className="relative overflow-hidden bg-slate-950 text-slate-950 dark:text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(58,134,255,0.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(0,245,212,0.14),transparent_24%),linear-gradient(112deg,rgba(249,251,255,0.9),rgba(235,242,255,0.84),rgba(246,248,255,0.92))] dark:bg-[radial-gradient(circle_at_20%_25%,rgba(24,53,102,0.38),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(0,245,212,0.16),transparent_24%),linear-gradient(112deg,rgba(5,13,34,0.95),rgba(16,30,67,0.86),rgba(8,16,38,0.92))]" />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-28 h-72 w-72 rounded-full bg-brand-teal/18 blur-3xl dark:bg-brand-teal/12" />
        <div className="absolute right-[-3rem] top-10 h-96 w-96 rounded-full bg-accent-purple/14 blur-3xl dark:bg-accent-purple/18" />
        <div className="absolute bottom-[-6rem] left-1/3 h-72 w-72 rounded-full bg-brand-cyan/12 blur-3xl dark:bg-brand-cyan/14" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_560px] lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <div className="mb-8 flex justify-start">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-slate-200/80 bg-[radial-gradient(circle_at_35%_30%,rgba(18,38,79,0.92),rgba(7,16,36,0.98))] shadow-[0_24px_80px_rgba(33,54,104,0.18)] dark:border-white/15 dark:shadow-[0_24px_80px_rgba(0,0,0,0.38)]">
              <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_210deg,#13d8d1,#4e88ff,#8b4df6,#13d8d1)] p-[3px] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:xor] opacity-95" />
              <div className="absolute inset-[7px] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(18,38,79,0.94),rgba(5,12,29,0.98))]" />
              <Image
                src="/images/hero-emblem.png"
                alt={content.pageHeroLabels.brandLogoAlt}
                width={120}
                height={120}
                className="relative z-10 h-28 w-28 object-contain"
                priority
              />
            </div>
          </div>

          <p className="text-base text-brand-deep-teal dark:text-brand-teal sm:text-xl">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl xl:text-[4.75rem]">
            {content.hero.title}
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700 sm:text-2xl sm:leading-10 dark:text-white/74">
            {content.hero.description}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gradient-to-r from-accent-purple to-[#8b4df6] px-7 text-white hover:from-[#8b4df6] hover:to-accent-purple-deep"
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
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:justify-self-end"
        >
          <ServiceEstimator locale={locale} />
        </motion.div>
      </div>
    </section>
  )
}
