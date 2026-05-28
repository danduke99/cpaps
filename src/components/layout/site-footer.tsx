import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin } from 'lucide-react'
import { siteConfig, navItems } from '@/src/lib/site-data'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt={siteConfig.name}
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span className="font-serif text-xl font-semibold">
                {siteConfig.name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent-purple"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Services</h3>
            <ul className="space-y-2">
              {navItems
                .find((item) => item.label === 'Services')
                ?.children?.slice(0, 5)
                .map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-accent-purple"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Contact Us</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent-purple"
                >
                  <Phone className="h-4 w-4 shrink-0 text-accent-purple" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent-purple"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent-purple" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <p className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple" />
                  {siteConfig.contact.address}
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} {siteConfig.fullName}. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Founded by {siteConfig.founder.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
