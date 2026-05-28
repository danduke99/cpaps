'use client'

import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { heroSteps, siteConfig } from '@/src/lib/site-data'
import { InteractiveLogo } from '@/src/components/shared/interactive-logo'
import { ServiceEstimator } from '@/src/components/shared/service-estimator'

// Mobile hero card component
function MobileHeroCard({
  step,
  index,
}: {
  step: (typeof heroSteps)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="rounded-2xl border border-white/20 bg-white/80 p-6 backdrop-blur-md dark:border-white/10 dark:bg-slate-900/80"
    >
      <h3 className="font-serif text-2xl font-bold text-foreground">{step.title}</h3>
      <p className="mt-2 text-lg font-medium text-accent-purple">{step.subtitle}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p>
      {step.id === 'cta' && (
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="bg-accent-purple hover:bg-accent-purple-deep text-white">
            <Link href="/contact">
              Get a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-brand-deep-teal bg-white/50 text-brand-deep-teal dark:bg-transparent">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="mr-2 h-4 w-4" />
              WhatsApp
            </a>
          </Button>
        </div>
      )}
    </motion.div>
  )
}

export function InteractiveHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Transform scroll progress to step index (0-3)
  const stepIndex = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 1, 2, 3, 3])

  return (
    <>
      {/* Desktop Sticky Hero */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: '400vh' }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          {/* Background image with overlay */}
          <div className="absolute inset-0">
            <Image
              src="/images/hero-bg.jpg"
              alt=""
              fill
              className="object-cover"
              priority
            />
            {/* Light mode overlay - softer, warmer tones */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/85 via-slate-50/80 to-white/75 dark:from-slate-950/90 dark:via-slate-900/85 dark:to-slate-950/80" />
          </div>

          {/* Animated accent shapes */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              style={{ opacity: useTransform(scrollYProgress, [0, 0.5], [0.4, 0.15]) }}
              className="absolute -right-1/4 -top-1/4 h-[700px] w-[700px] rounded-full bg-brand-teal/30 blur-3xl"
            />
            <motion.div
              style={{ opacity: useTransform(scrollYProgress, [0, 0.5], [0.3, 0.4]) }}
              className="absolute -bottom-1/4 -left-1/4 h-[700px] w-[700px] rounded-full bg-accent-purple/30 blur-3xl"
            />
            <motion.div
              style={{ opacity: useTransform(scrollYProgress, [0.3, 0.7], [0, 0.25]) }}
              className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-brand-cyan/25 blur-3xl"
            />
          </div>

          <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-12 px-8 lg:px-16">
            {/* Left content */}
            <div className="max-w-xl">
              {heroSteps.map((step, index) => (
                <motion.div
                  key={step.id}
                  style={{
                    opacity: useTransform(
                      stepIndex,
                      [index - 0.5, index, index + 0.5],
                      [0, 1, 0]
                    ),
                    y: useTransform(
                      stepIndex,
                      [index - 0.5, index, index + 0.5],
                      [40, 0, -40]
                    ),
                    display: useTransform(stepIndex, (latest) =>
                      Math.abs(latest - index) < 1 ? 'block' : 'none'
                    ),
                  }}
                  className="absolute"
                >
                  {/* Interactive Logo - only show on first step */}
                  {index === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="mb-6"
                    >
                      <InteractiveLogo size={100} />
                    </motion.div>
                  )}
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-purple/30 bg-accent-purple/10 px-4 py-1.5 text-sm font-medium text-accent-purple"
                  >
                    <span className="h-2 w-2 animate-pulse rounded-full bg-accent-purple" />
                    Professional Accounting Services
                  </motion.div>
                  <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground xl:text-6xl">
                    {step.title}
                  </h1>
                  <p className="mt-4 text-xl font-medium text-accent-purple xl:text-2xl">
                    {step.subtitle}
                  </p>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  {step.id === 'cta' && (
                    <div className="mt-8 flex gap-4">
                      <Button
                        asChild
                        size="lg"
                        className="group bg-accent-purple px-8 text-white shadow-lg shadow-accent-purple/25 hover:bg-accent-purple-deep hover:shadow-accent-purple/40"
                      >
                        <Link href="/contact">
                          Get a Quote
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="border-brand-deep-teal bg-white/50 text-brand-deep-teal hover:bg-brand-teal/10 dark:bg-transparent"
                      >
                        <a
                          href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="mr-2 h-4 w-4" />
                          WhatsApp
                        </a>
                      </Button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Right side - Service Estimator */}
            <div className="hidden xl:block">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <ServiceEstimator />
              </motion.div>
            </div>
          </div>

          {/* Scroll progress indicator */}
          <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
            {heroSteps.map((step, index) => (
              <motion.div
                key={step.id}
                style={{
                  scale: useTransform(
                    stepIndex,
                    [index - 0.5, index, index + 0.5],
                    [1, 1.2, 1]
                  ),
                  opacity: useTransform(
                    stepIndex,
                    [index - 0.5, index, index + 0.5],
                    [0.4, 1, 0.4]
                  ),
                }}
                className="h-2 w-2 rounded-full bg-accent-purple"
              />
            ))}
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-24 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
          >
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="h-6 w-4 rounded-full border-2 border-muted-foreground/50"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-accent-purple"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile/Tablet Hero */}
      <section className="relative overflow-hidden py-12 lg:hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt=""
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-slate-50/85 to-white/80 dark:from-slate-950/90 dark:via-slate-900/85 dark:to-slate-950/85" />
        </div>

        {/* Background accent shapes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-1/4 -top-1/4 h-72 w-72 rounded-full bg-brand-teal/25 blur-3xl" />
          <div className="absolute -bottom-1/4 -left-1/4 h-72 w-72 rounded-full bg-accent-purple/25 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-2xl space-y-6 px-4">
          {/* Mobile Interactive Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex justify-center"
          >
            <InteractiveLogo size={80} />
          </motion.div>
          
          {/* Mobile badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto inline-flex w-fit items-center gap-2 rounded-full border border-accent-purple/30 bg-white/80 px-4 py-1.5 text-sm font-medium text-accent-purple backdrop-blur-sm dark:bg-accent-purple/10"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent-purple" />
            Professional Accounting Services
          </motion.div>

          {heroSteps.map((step, index) => (
            <MobileHeroCard key={step.id} step={step} index={index} />
          ))}
          
          {/* Mobile Service Estimator */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="pt-4"
          >
            <ServiceEstimator />
          </motion.div>
        </div>
      </section>
    </>
  )
}
