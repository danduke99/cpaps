'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { type Locale, type SiteContent } from '@/src/lib/site-content'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

type FieldName =
  | 'name'
  | 'email'
  | 'phone'
  | 'service'
  | 'appointmentType'
  | 'message'

interface ApiErrorResponse {
  error?: string
  fieldErrors?: Partial<Record<FieldName, string>>
}

interface ContactFormProps {
  locale: Locale
  content: SiteContent
}

export function ContactForm({ locale, content }: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    appointmentType: '',
    message: '',
    companyWebsite: '',
  })
  const [submittedAt] = useState(() => Date.now())

  function updateField<K extends keyof typeof formData>(field: K, value: (typeof formData)[K]) {
    setFormData((current) => ({ ...current, [field]: value }))
    if (field in fieldErrors) {
      setFieldErrors((current) => ({ ...current, [field]: undefined }))
    }
    if (errorMessage) {
      setErrorMessage('')
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMessage('')
    setFieldErrors({})

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale,
          submittedAt,
        }),
      })

      const payload = (await response.json().catch(() => ({}))) as ApiErrorResponse

      if (!response.ok) {
        setFieldErrors(payload.fieldErrors || {})
        setErrorMessage(
          payload.error ||
            (response.status === 429
              ? content.form.rateLimitError
              : content.form.genericError)
        )
        setStatus('error')
        return
      }

      setStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        appointmentType: '',
        message: '',
        companyWebsite: '',
      })
      setFieldErrors({})
      setErrorMessage('')
    } catch {
      setStatus('error')
      setErrorMessage(content.form.genericError)
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-8 text-center"
      >
        <CheckCircle className="mb-4 h-16 w-16 text-brand-teal" />
        <h3 className="font-serif text-2xl font-bold text-foreground">
          {content.form.successTitle}
        </h3>
        <p className="mt-2 text-muted-foreground">{content.form.successMessage}</p>
        <Button
          onClick={() => setStatus('idle')}
          variant="outline"
          className="mt-6"
        >
          {content.form.successCta}
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="hidden" aria-hidden="true">
        <Label htmlFor="companyWebsite">{content.form.honeypotLabel}</Label>
        <Input
          id="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={formData.companyWebsite}
          onChange={(e) => updateField('companyWebsite', e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{content.form.labels.name} *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder={content.form.placeholders.name}
            aria-invalid={Boolean(fieldErrors.name)}
            disabled={status === 'submitting'}
          />
          {fieldErrors.name ? <p className="text-sm text-destructive">{fieldErrors.name}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{content.form.labels.email} *</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder={content.form.placeholders.email}
            aria-invalid={Boolean(fieldErrors.email)}
            disabled={status === 'submitting'}
          />
          {fieldErrors.email ? <p className="text-sm text-destructive">{fieldErrors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">{content.form.labels.phone}</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder={content.form.placeholders.phone}
            aria-invalid={Boolean(fieldErrors.phone)}
            disabled={status === 'submitting'}
          />
          {fieldErrors.phone ? <p className="text-sm text-destructive">{fieldErrors.phone}</p> : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="service">{content.form.labels.service}</Label>
          <Select
            value={formData.service}
            onValueChange={(value) => updateField('service', value)}
            disabled={status === 'submitting'}
          >
            <SelectTrigger id="service" aria-invalid={Boolean(fieldErrors.service)}>
              <SelectValue placeholder={content.form.placeholders.service} />
            </SelectTrigger>
            <SelectContent>
              {content.services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.title}
                </SelectItem>
              ))}
              <SelectItem value="other">{content.form.serviceFallback}</SelectItem>
            </SelectContent>
          </Select>
          {fieldErrors.service ? <p className="text-sm text-destructive">{fieldErrors.service}</p> : null}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="appointmentType">{content.form.labels.appointmentType} *</Label>
        <Select
          value={formData.appointmentType}
          onValueChange={(value) => updateField('appointmentType', value)}
          disabled={status === 'submitting'}
        >
          <SelectTrigger id="appointmentType" aria-invalid={Boolean(fieldErrors.appointmentType)}>
            <SelectValue placeholder={content.form.labels.appointmentType} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="office">{content.form.appointmentOptions.office}</SelectItem>
            <SelectItem value="remote">{content.form.appointmentOptions.remote}</SelectItem>
            <SelectItem value="no-preference">
              {content.form.appointmentOptions.noPreference}
            </SelectItem>
          </SelectContent>
        </Select>
        {fieldErrors.appointmentType ? (
          <p className="text-sm text-destructive">{fieldErrors.appointmentType}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{content.form.labels.message} *</Label>
        <Textarea
          id="message"
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          placeholder={content.form.placeholders.message}
          rows={6}
          aria-invalid={Boolean(fieldErrors.message)}
          disabled={status === 'submitting'}
        />
        {fieldErrors.message ? <p className="text-sm text-destructive">{fieldErrors.message}</p> : null}
      </div>

      {status === 'error' && errorMessage ? (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-destructive"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-medium">{content.form.errorTitle}</p>
              <p className="text-sm">{errorMessage}</p>
            </div>
          </div>
        </motion.div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={status === 'submitting'}
        className="w-full rounded-full bg-accent-purple text-white hover:bg-accent-purple-deep"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {content.form.submitting}
          </>
        ) : (
          content.form.submit
        )}
      </Button>
    </form>
  )
}
