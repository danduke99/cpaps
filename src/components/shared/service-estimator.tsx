'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getSiteContent } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function ServiceEstimator({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)
  const [selectedService, setSelectedService] = useState(content.services[0]?.id ?? '')
  const [selectedProfile, setSelectedProfile] = useState(
    content.hero.helperProfiles[0]?.id ?? ''
  )

  const selectedServiceHref = useMemo(() => {
    const params = new URLSearchParams()

    if (selectedService) {
      params.set('service', selectedService)
    }

    if (selectedProfile) {
      params.set('profile', selectedProfile)
    }

    const query = params.toString()
    return `${withLocale(locale, '/contact')}${query ? `?${query}` : ''}`
  }, [locale, selectedProfile, selectedService])

  return (
    <div className="w-full max-w-xl rounded-[28px] border border-slate-200/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(239,245,255,0.92))] p-5 shadow-[0_24px_80px_rgba(42,67,122,0.18)] backdrop-blur-xl dark:border-white/12 dark:bg-[linear-gradient(180deg,rgba(15,27,60,0.96),rgba(10,20,45,0.94))] dark:shadow-[0_24px_80px_rgba(0,0,0,0.4)] sm:p-7">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-purple/14 text-accent-purple">
          <Sparkles className="h-5 w-5" />
        </div>
        <h2 className="font-serif text-[2rem] font-semibold text-slate-950 dark:text-white">
          {content.hero.helperTitle}
        </h2>
      </div>

      <div className="mt-8">
        <p className="text-lg text-slate-600 dark:text-white/76">
          {content.hero.helperPrompt}
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {content.services.slice(0, 6).map((service) => {
            const isSelected = selectedService === service.id

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setSelectedService(service.id)}
                className={`rounded-[18px] border px-4 py-4 text-left text-base transition ${
                  isSelected
                    ? 'border-brand-teal/75 bg-brand-teal/12 text-slate-950 shadow-[0_0_0_1px_rgba(0,159,183,0.16)] dark:bg-brand-teal/10 dark:text-white dark:shadow-[0_0_0_1px_rgba(0,245,212,0.22)]'
                    : 'border-slate-200 bg-white/88 text-slate-700 shadow-sm hover:border-brand-teal/45 hover:bg-white dark:border-white/10 dark:bg-[#09142f]/85 dark:text-white/82'
                }`}
              >
                <span className="block leading-6">{service.title}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8">
        <p className="text-lg text-slate-600 dark:text-white/76">
          {content.hero.helperClientPrompt}
        </p>
        <div className="mt-5 space-y-3">
          {content.hero.helperProfiles.map((profile) => {
            const isSelected = selectedProfile === profile.id

            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => setSelectedProfile(profile.id)}
                className={`w-full rounded-[18px] border px-4 py-4 text-left text-base transition ${
                  isSelected
                    ? 'border-accent-purple/70 bg-accent-purple/12 text-slate-950 shadow-[0_0_0_1px_rgba(155,93,229,0.16)] dark:bg-accent-purple/14 dark:text-white dark:shadow-[0_0_0_1px_rgba(155,93,229,0.24)]'
                    : 'border-slate-200 bg-white/88 text-slate-700 shadow-sm hover:border-accent-purple/45 hover:bg-white dark:border-white/10 dark:bg-[#09142f]/85 dark:text-white/82'
                }`}
              >
                {profile.label}
              </button>
            )
          })}
        </div>
      </div>

      <p className="mt-6 text-sm leading-7 text-slate-500 dark:text-white/60">
        {content.hero.helperNote}
      </p>

      <div className="mt-7">
        <Button
          asChild
          className="h-14 w-full rounded-[18px] bg-linear-to-r from-accent-purple to-[#8b4df6] text-lg text-white hover:from-[#8b4df6] hover:to-accent-purple-deep"
        >
          <Link href={selectedServiceHref}>{content.hero.helperContinue}</Link>
        </Button>
      </div>
    </div>
  )
}
