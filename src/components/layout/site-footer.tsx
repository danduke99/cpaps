import Image from 'next/image'
import Link from 'next/link'
import { Facebook, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { getSiteContent } from '@/src/lib/site-content'
import { withLocale, type Locale } from '@/src/lib/i18n'

export function SiteFooter({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/', label: content.nav.home },
    { href: '/about', label: content.nav.about },
    { href: '/services', label: content.nav.services },
    { href: '/contact', label: content.nav.contact },
  ]

  return (
    <footer className="border-t border-slate-200 bg-[linear-gradient(180deg,rgba(248,250,255,1),rgba(237,243,255,0.96))] text-slate-900 dark:border-white/10 dark:bg-[linear-gradient(180deg,rgba(5,13,34,1),rgba(9,19,41,0.98))] dark:text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
          <div className="space-y-5">
            <div className="max-w-md rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
              <Image
                src="/images/brand-full.png"
                alt={content.pageHeroLabels.brandLogoAlt}
                width={560}
                height={260}
                className="h-auto w-full object-contain"
              />
            </div>
            <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-white/72">
              {content.metadata.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-deep-teal dark:text-brand-teal">
              {content.footer.quickLinks}
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={withLocale(locale, item.href)}
                    className="text-sm text-slate-600 transition hover:text-slate-950 dark:text-white/78 dark:hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-deep-teal dark:text-brand-teal">
              {content.footer.contact}
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-600 dark:text-white/78">
              <li>
                <a
                  href={`tel:${content.business.phoneHref}`}
                  className="inline-flex items-center gap-3 transition hover:text-slate-950 dark:hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand-deep-teal dark:text-brand-teal" />
                  {content.business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${content.business.email}`}
                  className="inline-flex items-center gap-3 transition hover:text-slate-950 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand-deep-teal dark:text-brand-teal" />
                  {content.business.email}
                </a>
              </li>
              <li className="inline-flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep-teal dark:text-brand-teal" />
                <span>{content.business.addressLines.join(', ')}</span>
              </li>
              <li>
                <a
                  href={content.business.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-slate-950 dark:hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-brand-deep-teal dark:text-brand-teal" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={content.business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 transition hover:text-slate-950 dark:hover:text-white"
                >
                  <Facebook className="h-4 w-4 text-brand-deep-teal dark:text-brand-teal" />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-white/10 dark:text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {content.business.fullName}. {content.footer.rights}
          </p>
          <p>
            {content.footer.founderLabel} {content.business.founderName}
          </p>
        </div>
      </div>
    </footer>
  )
}
