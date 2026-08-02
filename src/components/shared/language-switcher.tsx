'use client'

import Link from 'next/link'
import { Languages } from 'lucide-react'
import { usePathname } from 'next/navigation'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import {
  type Locale,
  stripLocaleFromPath,
  withLocale,
  type SiteContent,
} from '@/src/lib/site-content'

interface LanguageSwitcherProps {
  locale: Locale
  content: SiteContent
  className?: string
}

export function LanguageSwitcher({
  locale,
  content,
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname()
  const basePath = stripLocaleFromPath(pathname)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className={className || 'h-9 gap-2 rounded-full border border-border/70 px-3 text-sm'}
          aria-label={content.languageSwitcher.label}
        >
          <Languages className="h-4 w-4" />
          <span>{content.languageSwitcher.locales[locale]}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {(['en', 'es'] as const).map((nextLocale) => (
          <DropdownMenuItem key={nextLocale} asChild>
            <Link href={withLocale(nextLocale, basePath)} className="flex w-full items-center justify-between">
              <span>{content.languageSwitcher.locales[nextLocale]}</span>
              {nextLocale === locale ? <span className="h-2 w-2 rounded-full bg-accent-purple" /> : null}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
