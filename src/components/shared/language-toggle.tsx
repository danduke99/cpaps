'use client'

import Link from 'next/link'
import { Languages } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  getLocaleLabel,
  locales,
  stripLocaleFromPath,
  withLocale,
  type Locale,
} from '@/src/lib/i18n'
import { getSiteContent } from '@/src/lib/site-content'

export function LanguageToggle({
  locale,
  compact = false,
}: {
  locale: Locale
  compact?: boolean
}) {
  const pathname = usePathname()
  const currentPath = stripLocaleFromPath(pathname || '/')
  const content = getSiteContent(locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={`rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-50 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:hover:text-white ${
            compact ? 'px-3' : 'px-4'
          }`}
        >
          <Languages className="mr-2 h-4 w-4" />
          {locale === 'en' ? 'English' : 'Español'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="border-slate-200 bg-white/96 text-slate-900 shadow-xl dark:border-white/10 dark:bg-slate-950/96 dark:text-white"
      >
        {locales.map((targetLocale) => (
          <DropdownMenuItem key={targetLocale} asChild>
            <Link href={withLocale(targetLocale, currentPath)} aria-label={content.nav.language}>
              {getLocaleLabel(targetLocale)}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
