'use client'

import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { SectionContainer } from '@/src/components/shared/section-container'
import { getSiteContent } from '@/src/lib/site-content'
import type { Locale } from '@/src/lib/i18n'

export function TestimonialsSection({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

  return (
    <SectionContainer className="bg-muted/40 dark:bg-slate-950/60">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-teal">
          {content.home.testimonialsEyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {content.home.testimonialsTitle}
        </h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {content.home.testimonialsDescription}
        </p>
      </motion.div>

      <div className="mt-12 grid gap-6 xl:grid-cols-3">
        {content.testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <Card className="h-full border-border/70 bg-background/92 shadow-sm dark:bg-slate-900/70">
              <CardContent className="flex h-full flex-col p-6">
                <Quote className="h-9 w-9 text-accent-purple/40" />
                <p className="mt-5 flex-1 text-base leading-8 text-muted-foreground">
                  {testimonial.content}
                </p>
                <div className="mt-6 border-t border-border/70 pt-4">
                  <p className="font-semibold text-foreground">{testimonial.attribution}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}
