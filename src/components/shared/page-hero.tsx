'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { Locale } from '@/src/lib/i18n'

interface PageHeroProps {
  title: string
  subtitle?: string
  description?: string
  className?: string
  locale: Locale
}

export function PageHero({
  title,
  subtitle,
  description,
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-slate-200 py-20 text-slate-950 dark:border-white/10 dark:bg-slate-950 dark:text-white lg:py-24',
        className
      )}
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(58,134,255,0.18),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(0,245,212,0.14),transparent_24%),linear-gradient(112deg,rgba(249,251,255,0.9),rgba(235,242,255,0.84),rgba(246,248,255,0.92))] dark:bg-gradient-to-br dark:from-slate-950/92 dark:via-[#122244]/88 dark:to-[#081126]/92" />
      </div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 top-16 h-72 w-72 rounded-full bg-brand-teal/18 blur-3xl dark:bg-brand-teal/15" />
        <div className="absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-accent-purple/14 blur-3xl dark:bg-accent-purple/18" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl text-center"
        >
          {subtitle ? (
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-deep-teal dark:text-brand-teal">
              {subtitle}
            </p>
          ) : null}
          <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-white/74">
              {description}
            </p>
          ) : null}
        </motion.div>
      </div>
    </section>
  )
}
