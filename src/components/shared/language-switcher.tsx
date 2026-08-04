'use client'

import { LanguageToggle } from '@/src/components/shared/language-toggle'
import type { Locale } from '@/src/lib/i18n'
import type { SiteContent } from '@/src/lib/site-content'

interface LanguageSwitcherProps {
  locale: Locale
  content?: SiteContent
  className?: string
}

export function LanguageSwitcher({
  locale,
}: LanguageSwitcherProps) {
  return <LanguageToggle locale={locale} />
}
