'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  Briefcase,
  Building2,
  FileText,
  Files,
  LineChart,
  MonitorCheck,
  Receipt,
  Scale,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import type { Service } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

const serviceIcons = {
  'badge-dollar-sign': BadgeDollarSign,
  'book-open': BookOpen,
  briefcase: Briefcase,
  'building-2': Building2,
  'file-text': FileText,
  files: Files,
  'line-chart': LineChart,
  'monitor-check': MonitorCheck,
  receipt: Receipt,
  scale: Scale,
  wallet: Wallet,
} as const

interface ServiceCardProps {
  service: Service
  locale: Locale
  ctaLabel: string
  index?: number
}

export function ServiceCard({
  service,
  locale,
  ctaLabel,
  index = 0,
}: ServiceCardProps) {
  const Icon = serviceIcons[service.icon]

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <Card
        id={service.id}
        className="group flex h-full flex-col border-border/70 bg-background/92 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent-purple/40 hover:shadow-xl hover:shadow-accent-purple/8 dark:bg-slate-900/70"
      >
        <CardHeader className="pb-4">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-brand-teal/20 to-accent-purple/20 text-accent-purple">
            <Icon className="h-6 w-6" />
          </div>
          <h3 className="font-serif text-2xl font-semibold leading-tight text-foreground">
            {service.title}
          </h3>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-base leading-8 text-muted-foreground">
            {service.description}
          </p>
        </CardContent>
        <CardFooter>
          <Button
            asChild
            variant="ghost"
            className="px-0 text-accent-purple hover:bg-transparent hover:text-accent-purple-deep"
          >
            <Link href={`${withLocale(locale, '/contact')}?service=${service.id}`}>
              {ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
