import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import {
  businessConfig,
  getContactValue,
  type Locale,
  type SiteContent,
  withLocale,
} from '@/src/lib/site-content'
import { BrandMark } from '@/src/components/shared/brand-mark'

interface SiteFooterProps {
  locale: Locale
  content: SiteContent
}

export function SiteFooter({ locale, content }: SiteFooterProps) {
  const currentYear = new Date().getFullYear()
  const phone = getContactValue('phone')
  const officeAddress = getContactValue('officeAddress')

  return (
    <footer className="border-t border-white/60 bg-linear-to-br from-slate-50 via-white to-brand-teal/5 dark:border-white/10 dark:from-slate-950 dark:via-slate-950 dark:to-brand-teal/10">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <BrandMark href={withLocale(locale, '/')} />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {businessConfig.description}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {content.footer.temporaryNote}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">{content.footer.quickLinks}</h3>
            <ul className="space-y-2">
              <li>
                <Link href={withLocale(locale, '/')} className="text-sm text-muted-foreground transition-colors hover:text-accent-purple">
                  {content.nav.home}
                </Link>
              </li>
              <li>
                <Link href={withLocale(locale, '/about')} className="text-sm text-muted-foreground transition-colors hover:text-accent-purple">
                  {content.nav.about}
                </Link>
              </li>
              <li>
                <Link href={withLocale(locale, '/services')} className="text-sm text-muted-foreground transition-colors hover:text-accent-purple">
                  {content.nav.services}
                </Link>
              </li>
              <li>
                <Link href={withLocale(locale, '/contact')} className="text-sm text-muted-foreground transition-colors hover:text-accent-purple">
                  {content.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">{content.footer.services}</h3>
            <ul className="space-y-2">
              {content.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={withLocale(locale, `/services#${service.id}`)}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent-purple"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">{content.footer.contact}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple" />
                <a href={`mailto:${businessConfig.contact.email}`} className="hover:text-accent-purple">
                  {businessConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple" />
                <span>{phone || content.contactMethods.phoneDescription}</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple" />
                <span>{officeAddress || content.contactMethods.officeDescription}</span>
              </li>
            </ul>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">{content.footer.markets}:</span>{' '}
                {businessConfig.supportedMarkets.join(', ')}
              </p>
              <p>
                <span className="font-medium text-foreground">{content.footer.consultations}:</span>{' '}
                {businessConfig.consultations.join(' / ')}
              </p>
              <p>
                <span className="font-medium text-foreground">{content.footer.languages}:</span>{' '}
                {businessConfig.languages.join(' / ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/70 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {businessConfig.fullName}. {content.footer.rights}
            </p>
            <p className="text-sm text-muted-foreground">
              {content.footer.founder} {businessConfig.founder.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
