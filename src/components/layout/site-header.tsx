'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/src/components/shared/theme-toggle'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  type Locale,
  type SiteContent,
  withLocale,
  businessConfig,
} from '@/src/lib/site-content'
import { BrandMark } from '@/src/components/shared/brand-mark'
import { LanguageSwitcher } from '@/src/components/shared/language-switcher'

interface SiteHeaderProps {
  locale: Locale
  content: SiteContent
}

export function SiteHeader({ locale, content }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: content.nav.home, href: withLocale(locale, '/') },
    { label: content.nav.about, href: withLocale(locale, '/about') },
    {
      label: content.nav.services,
      href: withLocale(locale, '/services'),
      children: content.services.map((service) => ({
        label: service.title,
        href: withLocale(locale, `/services#${service.id}`),
      })),
    },
    { label: content.nav.contact, href: withLocale(locale, '/contact') },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/88 shadow-sm shadow-slate-900/5 backdrop-blur supports-backdrop-filter:bg-white/78 dark:border-white/10 dark:bg-slate-950/92 dark:shadow-black/20 dark:supports-backdrop-filter:bg-slate-950/84">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6 lg:px-8">
        <nav className="hidden items-center gap-6 justify-self-start lg:flex">
          {navItems.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-slate-700 transition-colors hover:text-slate-950 dark:text-slate-200 dark:hover:text-white">
              {content.nav.services}
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64">
              <DropdownMenuItem asChild>
                <Link href={withLocale(locale, '/services')} className="w-full">
                  {content.nav.allServices}
                </Link>
              </DropdownMenuItem>
              {navItems[2].children?.map((child) => (
                <DropdownMenuItem key={child.href} asChild>
                  <Link href={child.href} className="w-full">
                    {child.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <BrandMark
          href={withLocale(locale, '/')}
          showWordmark={false}
          className="justify-self-center"
        />

        <div className="hidden items-center gap-3 justify-self-end lg:flex">
          <a
            href={`mailto:${businessConfig.contact.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 dark:hover:border-white/20 dark:hover:text-white"
          >
            <Mail className="h-4 w-4" />
            <span>{businessConfig.contact.email}</span>
          </a>
          <LanguageSwitcher
            locale={locale}
            content={content}
            className="h-9 gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 text-sm text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 dark:hover:bg-white/8"
          />
          <ThemeToggle
            content={content}
            className="h-9 w-9 rounded-full border border-slate-200/80 bg-white/80 text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 dark:hover:bg-white/8"
            iconClassName="h-5 w-5 text-current transition-colors"
          />
          <Button
            asChild
            className="rounded-full bg-accent-purple px-5 text-white shadow-lg shadow-accent-purple/20 hover:bg-accent-purple-deep"
          >
            <Link href={withLocale(locale, '/contact')}>{content.ctas.primary}</Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-self-end rounded-full border border-slate-200/80 bg-white/80 p-2 text-slate-700 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={
            locale === 'es'
              ? mobileMenuOpen
                ? 'Cerrar menu'
                : 'Abrir menu'
              : mobileMenuOpen
                ? 'Close menu'
                : 'Open menu'
          }
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-slate-200/70 bg-white/96 dark:border-white/10 dark:bg-slate-950/96 lg:hidden"
          >
            <div className="space-y-2 px-4 py-4">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-xl px-3 py-2 text-base font-medium text-slate-900 hover:bg-slate-100 dark:text-white dark:hover:bg-white/8"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="ml-4 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/8"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="mt-4 space-y-3 border-t border-slate-200/70 pt-4 dark:border-white/10">
                <LanguageSwitcher
                  locale={locale}
                  content={content}
                  className="h-9 w-full justify-start gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 text-sm text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 dark:hover:bg-white/8"
                />
                <div className="flex items-center justify-between rounded-xl border border-slate-200/80 px-3 py-2 dark:border-white/10">
                  <span className="text-sm text-slate-600 dark:text-slate-300">{content.theme.toggle}</span>
                  <ThemeToggle
                    content={content}
                    className="h-9 w-9 rounded-full border border-slate-200/80 bg-white/80 text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-white/4 dark:text-slate-200 dark:hover:bg-white/8"
                    iconClassName="h-5 w-5 text-current transition-colors"
                  />
                </div>
                <a
                  href={`mailto:${businessConfig.contact.email}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200/80 px-3 py-3 text-sm text-slate-700 dark:border-white/10 dark:text-slate-200"
                >
                  <Mail className="h-4 w-4" />
                  {businessConfig.contact.email}
                </a>
                <Button
                  asChild
                  className="w-full rounded-full bg-accent-purple text-white hover:bg-accent-purple-deep"
                >
                  <Link
                    href={withLocale(locale, '/contact')}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {content.ctas.primary}
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
