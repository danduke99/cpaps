'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardList,
  FileText,
  Users,
} from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Locale, Service } from '@/src/lib/site-content'
import { withLocale } from '@/src/lib/site-content'

const serviceIcons = {
  'book-open': BookOpen,
  calculator: Calculator,
  users: Users,
  'file-text': FileText,
  briefcase: Briefcase,
  'clipboard-list': ClipboardList,
}

interface ServiceCardProps {
  service: Service
  locale: Locale
  ctaLabel: string
  index?: number
}

export function ServiceCard({ service, locale, ctaLabel, index = 0 }: ServiceCardProps) {
  const Icon = serviceIcons[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        id={service.id}
        className="group h-full transition-all duration-300 hover:border-accent-purple/50 hover:shadow-lg hover:shadow-accent-purple/5 dark:bg-slate-900/50"
      >
        <CardHeader>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-teal/20 to-accent-purple/20 text-accent-purple transition-all duration-300 group-hover:from-accent-purple group-hover:to-accent-purple-deep group-hover:text-white">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-xl font-semibold text-foreground">
            {service.title}
          </h3>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="mb-4 text-muted-foreground">{service.description}</p>
          <ul className="space-y-2">
            {service.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-purple" />
                {feature}
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter>
          <Button
            asChild
            variant="ghost"
            className="group/btn p-0 text-accent-purple hover:bg-transparent hover:text-accent-purple-deep"
          >
            <Link href={withLocale(locale, '/contact')}>
              {ctaLabel}
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
