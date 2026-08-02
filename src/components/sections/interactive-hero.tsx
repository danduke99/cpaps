'use client'

import Image from 'next/image'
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
import { ServiceEstimator } from '@/src/components/shared/service-estimator'

function HeroBirdSeal() {
  return (
    <div className="relative flex h-44 w-44 items-center justify-center sm:h-48 sm:w-48">
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#13d8d4" />
            <stop offset="100%" stopColor="#8d46f6" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="82"
          className="fill-slate-950/90 dark:fill-[rgba(7,17,43,0.92)]"
        />
        <circle cx="100" cy="100" r="90" fill="none" stroke="url(#heroRing)" strokeWidth="5" />
      </svg>
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-slate-950 shadow-2xl shadow-cyan-950/25 dark:shadow-cyan-950/35 sm:h-40 sm:w-40">
        <Image
          src="/images/birdcpaps.png"
          alt=""
          width={98}
          height={98}
          className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          priority
        />
      </div>
    </div>
  )
}

interface InteractiveHeroProps {
  locale: Locale
  content: SiteContent
}

export function InteractiveHero({ locale, content }: InteractiveHeroProps) {
  const whatsapp = getContactValue('whatsapp')

  return (
    <section className="relative overflow-hidden bg-slate-950 text-slate-950 dark:text-white">
      <div className="absolute inset-0">
        <Image
          src={businessConfig.assets.heroBackground}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,250,252,0.90)_0%,rgba(241,245,249,0.82)_44%,rgba(226,232,240,0.76)_100%)] dark:bg-[linear-gradient(90deg,rgba(8,16,43,0.92)_0%,rgba(16,29,63,0.82)_44%,rgba(9,18,43,0.74)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(19,216,212,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(141,70,246,0.13),transparent_28%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(19,216,212,0.20),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(141,70,246,0.16),transparent_28%)]" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_31rem] lg:gap-12 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex max-w-2xl flex-col items-start"
        >
          <HeroBirdSeal />
          <p className="mt-8 text-lg font-medium text-brand-deep-teal dark:text-brand-teal">
            {content.homeHero.eyebrow}
          </p>
          <h1 className="mt-5 max-w-[12ch] font-serif text-5xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:max-w-[10.5ch] lg:text-7xl">
            {content.homeHero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700 dark:text-slate-300">
            {content.homeHero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent-purple px-8 text-white shadow-lg shadow-accent-purple/30 hover:bg-accent-purple-deep"
            >
              <Link href={withLocale(locale, '/contact')}>
                {content.ctas.primary}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-slate-300/90 bg-white/72 px-8 text-slate-900 hover:bg-white dark:border-white/20 dark:bg-white/6 dark:text-white dark:hover:bg-white/10"
            >
              {whatsapp ? (
                <a
                  href={`https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" />
                  {content.ctas.secondaryWhatsapp}
                </a>
              ) : (
                <a href={`mailto:${businessConfig.contact.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  {content.ctas.secondaryEmail}
                </a>
              )}
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="w-full"
        >
          <ServiceEstimator locale={locale} content={content} />
        </motion.div>
      </div>
    </section>
  )
}
