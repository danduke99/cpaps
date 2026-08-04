import type { Metadata } from 'next'
import Image from 'next/image'
import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ContactForm } from '@/src/components/forms/contact-form'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { SiteHeader } from '@/src/components/layout/site-header'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { WhatsAppQrCard } from '@/src/components/shared/whatsapp-qr-card'
import { getSiteContent } from '@/src/lib/site-content'
import { isLocale } from '@/src/lib/i18n'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params

  if (!isLocale(locale)) {
    return {}
  }

  const content = getSiteContent(locale)

  return {
    title: content.contactPage.meta.title,
    description: content.contactPage.meta.description,
  }
}

export default async function ContactLocalePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ service?: string; profile?: string }>
}) {
  const { locale } = await params
  const query = await searchParams

  if (!isLocale(locale)) {
    notFound()
  }

  const content = getSiteContent(locale)

  const contactMethods = [
    {
      icon: Phone,
      title: content.contactPage.phoneLabel,
      value: content.business.phoneDisplay,
      href: `tel:${content.business.phoneHref}`,
    },
    {
      icon: Mail,
      title: content.contactPage.emailLabel,
      value: content.business.email,
      href: `mailto:${content.business.email}`,
    },
    {
      icon: MessageCircle,
      title: content.contactPage.whatsappLabel,
      value: content.business.whatsappUrl.replace('https://wa.me/', '+'),
      href: content.business.whatsappUrl,
    },
    {
      icon: MapPin,
      title: content.contactPage.officeLabel,
      value: content.business.addressLines.join(', '),
    },
    {
      icon: Clock3,
      title: content.contactPage.hoursLabel,
      value: content.business.hours.join(' | '),
    },
  ]

  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <PageHero
          locale={locale}
          title={content.contactPage.heroTitle}
          subtitle={content.contactPage.heroEyebrow}
          description={content.contactPage.heroDescription}
        />

        <SectionContainer>
          <div className="grid gap-8 xl:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-6">
              <Card className="border-border/70 bg-background/90 shadow-xl shadow-slate-950/10 dark:bg-slate-900/70">
                <CardContent className="space-y-6 p-6">
                  <div className="rounded-2xl border border-border/70 bg-muted/30 p-5 dark:bg-slate-950/40">
                    <Image
                      src="/images/brand-full.png"
                      alt={content.pageHeroLabels.brandLogoAlt}
                      width={560}
                      height={260}
                      className="h-auto w-full object-contain"
                    />
                  </div>

                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-foreground">
                      {content.contactPage.reachOutTitle}
                    </h2>
                    <p className="mt-3 text-base leading-8 text-muted-foreground">
                      {content.contactPage.reachOutDescription}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {contactMethods.map((method) => {
                      const Icon = method.icon
                      const isLinked = Boolean(method.href)

                      return (
                        <div
                          key={method.title}
                          className="flex gap-4 rounded-2xl border border-border/70 bg-background/80 p-4 dark:bg-slate-950/40"
                        >
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-teal/20 to-accent-purple/20 text-accent-purple">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                              {method.title}
                            </p>
                            {isLinked ? (
                              <a
                                href={method.href}
                                target={
                                  method.href?.startsWith('http') ? '_blank' : undefined
                                }
                                rel={
                                  method.href?.startsWith('http')
                                    ? 'noopener noreferrer'
                                    : undefined
                                }
                                className="mt-1 block text-base leading-7 text-foreground hover:text-accent-purple"
                              >
                                {method.value}
                              </a>
                            ) : (
                              <p className="mt-1 text-base leading-7 text-foreground">
                                {method.value}
                              </p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      asChild
                      className="flex-1 bg-accent-purple text-white hover:bg-accent-purple-deep"
                    >
                      <a href={`tel:${content.business.phoneHref}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        {content.contactPage.phoneLabel}
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="flex-1 border-brand-teal/60 bg-background/70 text-foreground hover:bg-brand-teal/10"
                    >
                      <a
                        href={content.business.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        {content.contactPage.whatsappLabel}
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <WhatsAppQrCard locale={locale} />
            </div>

            <Card className="border-border/70 bg-background/92 shadow-xl shadow-slate-950/10 dark:bg-slate-900/72">
              <CardContent className="p-6 sm:p-8">
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  {content.contactPage.formTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {content.form.helperText}
                </p>
                <div className="mt-8">
                  <ContactForm
                    locale={locale}
                    initialService={query.service}
                    initialProfile={query.profile}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
