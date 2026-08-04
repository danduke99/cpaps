'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { getSiteContent } from '@/src/lib/site-content'
import type { Locale } from '@/src/lib/i18n'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm({
  locale,
  initialService = '',
  initialProfile = '',
}: {
  locale: Locale
  initialService?: string
  initialProfile?: string
}) {
  const content = getSiteContent(locale)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    clientProfile: initialProfile,
    consultationPreference: '',
    message: '',
    website: '',
  }))

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      clientProfile: '',
      consultationPreference: '',
      message: '',
      website: '',
    })
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          locale,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      resetForm()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[28px] border border-brand-teal/25 bg-brand-teal/8 p-8 text-center"
      >
        <CheckCircle className="mx-auto h-14 w-14 text-brand-teal" />
        <h3 className="mt-5 font-serif text-3xl font-semibold text-foreground">
          {content.form.successTitle}
        </h3>
        <p className="mt-3 text-base leading-8 text-muted-foreground">
          {content.form.successMessage}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setStatus('idle')}
        >
          {content.form.sendAnother}
        </Button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={(event) => updateField('website', event.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">{content.form.name}</Label>
          <Input
            id="name"
            required
            disabled={status === 'submitting'}
            value={formData.name}
            placeholder={content.form.placeholders.name}
            onChange={(event) => updateField('name', event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">{content.form.email}</Label>
          <Input
            id="email"
            type="email"
            required
            disabled={status === 'submitting'}
            value={formData.email}
            placeholder={content.form.placeholders.email}
            onChange={(event) => updateField('email', event.target.value)}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">{content.form.phone}</Label>
          <Input
            id="phone"
            type="tel"
            disabled={status === 'submitting'}
            value={formData.phone}
            placeholder={content.form.placeholders.phone}
            onChange={(event) => updateField('phone', event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="service">{content.form.service}</Label>
          <Select
            value={formData.service}
            onValueChange={(value) => updateField('service', value)}
            disabled={status === 'submitting'}
          >
            <SelectTrigger id="service">
              <SelectValue placeholder={content.form.placeholders.service} />
            </SelectTrigger>
            <SelectContent>
              {content.services.map((service) => (
                <SelectItem key={service.id} value={service.id}>
                  {service.title}
                </SelectItem>
              ))}
              <SelectItem value="other">{content.form.otherService}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="client-profile">{content.form.clientProfile}</Label>
          <Select
            value={formData.clientProfile}
            onValueChange={(value) => updateField('clientProfile', value)}
            disabled={status === 'submitting'}
          >
            <SelectTrigger id="client-profile">
              <SelectValue placeholder={content.form.placeholders.clientProfile} />
            </SelectTrigger>
            <SelectContent>
              {content.form.profiles.map((profile) => (
                <SelectItem key={profile.value} value={profile.value}>
                  {profile.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="consultation-preference">{content.form.preference}</Label>
          <Select
            value={formData.consultationPreference}
            onValueChange={(value) => updateField('consultationPreference', value)}
            disabled={status === 'submitting'}
          >
            <SelectTrigger id="consultation-preference">
              <SelectValue placeholder={content.form.placeholders.preference} />
            </SelectTrigger>
            <SelectContent>
              {content.form.preferences.map((preference) => (
                <SelectItem key={preference.value} value={preference.value}>
                  {preference.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">{content.form.message}</Label>
        <Textarea
          id="message"
          rows={6}
          required
          disabled={status === 'submitting'}
          value={formData.message}
          placeholder={content.form.placeholders.message}
          onChange={(event) => updateField('message', event.target.value)}
        />
      </div>

      {status === 'error' ? (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-destructive"
        >
          <AlertCircle className="h-5 w-5 shrink-0" />
          <p className="text-sm">{content.form.errorMessage}</p>
        </motion.div>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={status === 'submitting'}
        className="h-14 w-full rounded-[18px] bg-gradient-to-r from-accent-purple to-[#8b4df6] text-white hover:from-[#8b4df6] hover:to-accent-purple-deep"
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
