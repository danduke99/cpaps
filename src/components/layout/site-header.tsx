'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Mail, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { BirdLogo } from '@/src/components/birdLogo'
import { LanguageToggle } from '@/src/components/shared/language-toggle'
import { ThemeToggle } from '@/src/components/shared/theme-toggle'
import { stripLocaleFromPath, withLocale, type Locale } from '@/src/lib/i18n'
import { getSiteContent } from '@/src/lib/site-content'

export function SiteHeader({ locale }: { locale: Locale }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const content = getSiteContent(locale)

  const navItems = useMemo(
    () => [
      { href: '/', label: content.nav.home },
      { href: '/about', label: content.nav.about },
      { href: '/services', label: content.nav.services },
      { href: '/contact', label: content.nav.contact },
    ],
    [content.nav.about, content.nav.contact, content.nav.home, content.nav.services]
  )

  const currentPath = stripLocaleFromPath(pathname || '/')

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/88 text-slate-950 backdrop-blur-xl supports-[backdrop-filter]:bg-white/72 dark:border-white/10 dark:bg-slate-950/86 dark:text-white dark:supports-[backdrop-filter]:bg-slate-950/75">
      <div className="mx-auto grid h-24 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.slice(0, 3).map((item, index) => {
            const href = withLocale(locale, item.href)
            const isActive = currentPath === item.href
            const withDropdown = index === 2

            if (withDropdown) {
              return (
                <DropdownMenu key={item.href}>
                  <DropdownMenuTrigger className="group inline-flex items-center gap-1 text-base text-slate-700 transition-colors hover:text-slate-950 dark:text-white/85 dark:hover:text-white">
                    <span className={isActive ? 'text-slate-950 dark:text-white' : undefined}>
                      {item.label}
                    </span>
                    <ChevronDown className="h-4 w-4 text-slate-500 transition-transform group-data-[state=open]:rotate-180 dark:text-white/70" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="start"
                    className="min-w-56 border-slate-200 bg-white/96 text-slate-900 shadow-xl dark:border-white/10 dark:bg-slate-950/95 dark:text-white"
                  >
                    <DropdownMenuItem asChild>
                      <Link href={href}>{item.label}</Link>
                    </DropdownMenuItem>
                    {content.services.slice(0, 5).map((service) => (
                      <DropdownMenuItem key={service.id} asChild>
                        <Link href={`${href}#${service.id}`}>{service.title}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              )
            }

            return (
              <Link
                key={item.href}
                href={href}
                className={`text-base transition-colors hover:text-slate-950 dark:hover:text-white ${
                  isActive
                    ? 'text-slate-950 dark:text-white'
                    : 'text-slate-700 dark:text-white/78'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="justify-self-center">
          <BirdLogo locale={locale} />
        </div>

        <div className="hidden items-center justify-end gap-3 lg:flex">
          <a
            href={`mailto:${content.business.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 dark:border-white/10 dark:bg-white/5 dark:text-white/85 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
            <span>{content.business.email}</span>
          </a>
          <LanguageToggle locale={locale} />
          <ThemeToggle locale={locale} />
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-accent-purple to-[#8a4df6] px-6 text-white hover:from-[#8a4df6] hover:to-accent-purple-deep"
          >
            <Link href={withLocale(locale, '/contact')}>{content.nav.consultation}</Link>
          </Button>
        </div>

        <button
          type="button"
          className="justify-self-end rounded-full border border-slate-200 bg-white p-2.5 text-slate-900 shadow-sm lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
          onClick={() => setMobileMenuOpen((value) => !value)}
          aria-label={mobileMenuOpen ? content.nav.closeMenu : content.nav.openMenu}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200 bg-white/95 dark:border-white/10 dark:bg-slate-950/95 lg:hidden"
          >
            <div className="space-y-4 px-4 py-5 sm:px-6">
              {navItems.map((item) => {
                const href = withLocale(locale, item.href)
                const isActive = currentPath === item.href

                return (
                  <Link
                    key={item.href}
                    href={href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block rounded-2xl border px-4 py-3 text-base ${
                      isActive
                        ? 'border-brand-teal/60 bg-brand-teal/10 text-slate-950 dark:text-white'
                        : 'border-slate-200 bg-white text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-white/84'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              })}

              <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
                <a
                  href={`mailto:${content.business.email}`}
                  className="text-sm text-slate-700 dark:text-white/85"
                >
                  {content.business.email}
                </a>
                <div className="flex items-center justify-between">
                  <LanguageToggle locale={locale} compact />
                  <ThemeToggle locale={locale} />
                </div>
                <Button
                  asChild
                  className="rounded-full bg-gradient-to-r from-accent-purple to-[#8a4df6] text-white hover:from-[#8a4df6] hover:to-accent-purple-deep"
                >
                  <Link
                    href={withLocale(locale, '/contact')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {content.nav.consultation}
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
