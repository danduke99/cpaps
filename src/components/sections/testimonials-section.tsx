'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { SectionContainer } from '@/src/components/shared/section-container'
import { type SiteContent } from '@/src/lib/site-content'

interface TestimonialsSectionProps {
  content: SiteContent
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  return (
    <SectionContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
          {content.testimonialsSection.eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {content.testimonialsSection.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          {content.testimonialsSection.description}
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {content.testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full border-white/60 bg-white/90 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20">
              <CardContent className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <Quote className="h-8 w-8 text-accent-purple/30" />
                  {testimonial.isPlaceholder ? (
                    <span className="rounded-full bg-accent-purple/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-accent-purple">
                      {content.testimonialsSection.placeholderBadge}
                    </span>
                  ) : null}
                </div>
                <p className="mb-6 leading-relaxed text-muted-foreground">
                  {testimonial.content}
                </p>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}
