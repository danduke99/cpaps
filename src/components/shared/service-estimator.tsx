'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Briefcase,
  Calculator,
  ClipboardList,
  FileText,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
  type Locale,
  type Service,
  type SiteContent,
  withLocale,
} from '@/src/lib/site-content'

interface ServiceOption {
  id: string
  complexity: 'basic' | 'moderate' | 'comprehensive'
  baseHours: number
}

const serviceOptions: ServiceOption[] = [
  { id: 'bookkeeping', complexity: 'moderate', baseHours: 8 },
  { id: 'tax-preparation', complexity: 'comprehensive', baseHours: 12 },
  { id: 'payroll-support', complexity: 'basic', baseHours: 4 },
  { id: 'financial-statements', complexity: 'moderate', baseHours: 6 },
  { id: 'business-advisory', complexity: 'comprehensive', baseHours: 10 },
  { id: 'administrative-services', complexity: 'basic', baseHours: 5 },
]

const businessSizes = [
  { id: 'solo', multiplier: 1 },
  { id: 'small', multiplier: 1.5 },
  { id: 'medium', multiplier: 2.5 },
  { id: 'large', multiplier: 4 },
]

const serviceIcons = {
  'book-open': BookOpen,
  calculator: Calculator,
  users: Users,
  'file-text': FileText,
  briefcase: Briefcase,
  'clipboard-list': ClipboardList,
}

function getServiceTitle(services: Service[], id: string) {
  return services.find((service) => service.id === id)?.title || id
}

interface ServiceEstimatorProps {
  locale: Locale
  content: SiteContent
}

export function ServiceEstimator({ locale, content }: ServiceEstimatorProps) {
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [businessSize, setBusinessSize] = useState<string>('')
  const [showResult, setShowResult] = useState(false)

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    )
    setShowResult(false)
  }

  const estimate = useMemo(() => {
    if (selectedServices.length === 0 || !businessSize) return null

    const sizeMultiplier = businessSizes.find(s => s.id === businessSize)?.multiplier || 1
    const selectedServiceDetails = serviceOptions.filter(s => selectedServices.includes(s.id))
    
    const totalHours = selectedServiceDetails.reduce((acc, s) => acc + s.baseHours, 0) * sizeMultiplier
    
    // Determine complexity level
    const hasComprehensive = selectedServiceDetails.some(s => s.complexity === 'comprehensive')
    const hasModerate = selectedServiceDetails.some(s => s.complexity === 'moderate')
    
    let scopeLevel: 'Light' | 'Standard' | 'Comprehensive'
    if (hasComprehensive || selectedServices.length >= 4) {
      scopeLevel = 'Comprehensive'
    } else if (hasModerate || selectedServices.length >= 2) {
      scopeLevel = 'Standard'
    } else {
      scopeLevel = 'Light'
    }

    // Frequency recommendation
    const frequency: 'Monthly' | 'Bi-weekly' | 'Weekly' =
      totalHours > 30 ? 'Weekly' : totalHours > 15 ? 'Bi-weekly' : 'Monthly'

    return {
      totalHours: Math.round(totalHours),
      scopeLevel,
      frequency,
      services: selectedServiceDetails.map((s) => getServiceTitle(content.services, s.id)),
    }
  }, [selectedServices, businessSize, content.services])

  const handleReset = () => {
    setSelectedServices([])
    setBusinessSize('')
    setShowResult(false)
  }

  const canShowResult = selectedServices.length > 0 && businessSize

  return (
    <div className="relative w-full max-w-md">
      <div className="rounded-2xl border border-white/20 bg-white/90 p-6 shadow-2xl backdrop-blur-md dark:border-white/10 dark:bg-slate-900/90">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-accent-purple" />
            <h3 className="font-serif text-lg font-bold text-foreground">{content.estimator.title}</h3>
          </div>
          {(selectedServices.length > 0 || businessSize) && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <RotateCcw className="h-3 w-3" />
              {content.estimator.reset}
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Services Selection */}
              <div className="mb-5">
                <p className="mb-3 text-sm font-medium text-muted-foreground">
                  {content.estimator.servicesPrompt}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {serviceOptions.map(service => {
                    const isSelected = selectedServices.includes(service.id)
                    const iconName = content.services.find(s => s.id === service.id)?.icon
                    const ServiceIcon = iconName ? serviceIcons[iconName] : null
                    
                    return (
                      <motion.button
                        key={service.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleService(service.id)}
                        className={`relative flex items-center gap-2 rounded-lg border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-accent-purple bg-accent-purple/10 text-accent-purple'
                            : 'border-border bg-background/50 text-muted-foreground hover:border-accent-purple/50 hover:text-foreground'
                        }`}
                      >
                        {ServiceIcon && <ServiceIcon className="h-3.5 w-3.5 shrink-0" />}
                        <span className="truncate">{getServiceTitle(content.services, service.id)}</span>
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent-purple"
                          >
                            <Check className="h-2.5 w-2.5 text-white" />
                          </motion.div>
                        )}
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              {/* Business Size */}
              <div className="mb-5">
                <p className="mb-3 text-sm font-medium text-muted-foreground">
                  {content.estimator.sizePrompt}
                </p>
                <div className="space-y-2">
                  {businessSizes.map(size => (
                    <motion.button
                      key={size.id}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => {
                        setBusinessSize(size.id)
                        setShowResult(false)
                      }}
                      className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-all ${
                        businessSize === size.id
                          ? 'border-brand-teal bg-brand-teal/10 text-brand-deep-teal dark:text-brand-teal'
                          : 'border-border bg-background/50 text-muted-foreground hover:border-brand-teal/50 hover:text-foreground'
                      }`}
                    >
                      {content.estimator.sizeOptions[size.id as keyof typeof content.estimator.sizeOptions]}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Get Estimate Button */}
              <Button
                onClick={() => setShowResult(true)}
                disabled={!canShowResult}
                className="w-full bg-accent-purple text-white hover:bg-accent-purple-deep disabled:opacity-50"
              >
                {content.ctas.primary}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Scope Level */}
              <div className="rounded-xl bg-gradient-to-br from-accent-purple/10 to-brand-teal/10 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {content.estimator.resultTitle}
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-foreground">
                  {estimate ? content.estimator.scopeLabels[estimate.scopeLevel] : null}
                </p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-background/80 p-3">
                  <p className="text-xs text-muted-foreground">{content.estimator.hoursLabel}</p>
                  <p className="mt-0.5 text-lg font-bold text-foreground">
                    {estimate?.totalHours}
                    <span className="text-xs font-normal text-muted-foreground"> hrs</span>
                  </p>
                </div>
                <div className="rounded-lg bg-background/80 p-3">
                  <p className="text-xs text-muted-foreground">{content.estimator.frequencyLabel}</p>
                  <p className="mt-0.5 text-lg font-bold text-foreground">
                    {estimate ? content.estimator.frequencyLabels[estimate.frequency] : null}
                  </p>
                </div>
              </div>

              {/* Selected Services */}
              <div className="rounded-lg bg-background/80 p-3">
                <p className="mb-2 text-xs text-muted-foreground">{content.estimator.servicesLabel}</p>
                <div className="flex flex-wrap gap-1.5">
                  {estimate?.services.map(service => (
                    <span
                      key={service}
                      className="rounded-full bg-accent-purple/10 px-2.5 py-1 text-xs font-medium text-accent-purple"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowResult(false)}
                  className="flex-1"
                >
                  {content.ctas.adjust}
                </Button>
                <Button asChild className="flex-1 bg-accent-purple text-white hover:bg-accent-purple-deep">
                  <Link href={withLocale(locale, '/contact')}>
                    {content.ctas.primary}
                  </Link>
                </Button>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                {content.estimator.note}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
