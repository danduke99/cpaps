import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { InteractiveHero } from '@/src/components/sections/interactive-hero'
import { ServicesPreview } from '@/src/components/sections/services-preview'
import { TestimonialsSection } from '@/src/components/sections/testimonials-section'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ServiceCard } from '@/src/components/shared/service-card'
import { ContactForm } from '@/src/components/forms/contact-form'
import { WhatsAppQrCard } from '@/src/components/shared/whatsapp-qr-card'
import type { Locale } from '@/src/lib/i18n'
import type { SiteContent } from '@/src/lib/site-content'

interface PublicPageProps {
  locale: Locale
  content: SiteContent
}

function WhyChooseSection({ content }: Pick<PublicPageProps, 'content'>) {
  return (
    <SectionContainer className="bg-muted/40 dark:bg-slate-950/60">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-teal">
          {content.home.whyEyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {content.home.whyTitle}
        </h2>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          {content.home.whyDescription}
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {content.whyChoose.map((item) => (
          <Card
            key={item.title}
            className="border-border/70 bg-background/85 shadow-sm dark:bg-slate-900/60"
          >
            <CardContent className="p-6">
              <div className="mb-4 h-1.5 w-12 rounded-full bg-linear-to-r from-brand-teal via-brand-cyan to-accent-purple" />
              <h3 className="font-serif text-2xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionContainer>
  )
}

function FounderSection({ content }: Pick<PublicPageProps, 'content'>) {
  return (
    <SectionContainer>
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-teal">
            {content.home.founderEyebrow}
          </p>
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {content.home.founderTitle}
          </h2>
          {content.home.founderBody.map((paragraph) => (
            <p
              key={paragraph}
              className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <Card className="overflow-hidden border-border/80 bg-background/90 shadow-xl shadow-slate-950/10 dark:bg-slate-900/70">
          <CardContent className="p-0">
            <div className="relative aspect-4/3 bg-linear-to-br from-slate-100 via-white to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
              <Image
                src="/placeholder-user.jpg"
                alt={content.business.founderPlaceholderAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/85 via-slate-950/30 to-transparent p-6 text-white">
                <p className="font-serif text-3xl font-semibold">
                  {content.business.founderName}
                </p>
                <p className="mt-1 text-sm uppercase tracking-[0.22em] text-brand-teal">
                  {content.business.founderTitle}
                </p>
              </div>
            </div>
            <div className="border-t border-border/70 bg-muted/40 p-6 dark:bg-slate-950/50">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent-purple">
                {content.home.aboutLogoLabel}
              </p>
              <div className="mt-4 rounded-2xl border border-border/60 bg-background/90 p-5 dark:bg-slate-900/70">
                <Image
                  src="/images/brand-full.png"
                  alt={content.pageHeroLabels.brandLogoAlt}
                  width={560}
                  height={260}
                  className="h-auto w-full object-contain"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </SectionContainer>
  )
}

export function HomePage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <InteractiveHero locale={locale} />
        <ServicesPreview locale={locale} />
        <WhyChooseSection content={content} />
        <FounderSection content={content} />
        <TestimonialsSection locale={locale} />
        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}

export function AboutPage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <PageHero
          locale={locale}
          title={content.about.heroTitle}
          subtitle={content.about.heroEyebrow}
          description={content.about.heroDescription}
        />

        <SectionContainer>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-5">
              {content.about.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-8 text-muted-foreground sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Card className="overflow-hidden border-border/70 bg-background/95 shadow-xl shadow-slate-950/10 dark:bg-slate-900/70">
              <CardContent className="p-0">
                <div className="relative aspect-4/3 bg-linear-to-br from-slate-100 via-white to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
                  <Image
                    src="/placeholder-user.jpg"
                    alt={content.business.founderPlaceholderAlt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/85 via-slate-950/25 to-transparent p-6 text-white">
                    <p className="font-serif text-3xl font-semibold">
                      {content.about.founderCardTitle}
                    </p>
                    <p className="mt-1 text-sm uppercase tracking-[0.24em] text-brand-teal">
                      {content.about.founderCardDescription}
                    </p>
                  </div>
                </div>
                <div className="border-t border-border/60 p-6">
                  <Image
                    src="/images/brand-full.png"
                    alt={content.pageHeroLabels.brandLogoAlt}
                    width={560}
                    height={260}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </SectionContainer>

        <WhyChooseSection content={content} />
        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}

export function ServicesPage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <PageHero
          locale={locale}
          title={content.servicesPage.heroTitle}
          subtitle={content.servicesPage.heroEyebrow}
          description={content.servicesPage.heroDescription}
        />
        <SectionContainer>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {content.services.map((service, index) => (
              <ServiceCard
                key={service.id}
                locale={locale}
                service={service}
                ctaLabel={content.servicesPage.cardCta}
                index={index}
              />
            ))}
          </div>
        </SectionContainer>
        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}

export function ContactPage({ locale, content }: PublicPageProps) {
  const contactMethods = [
    {
      title: content.contactPage.phoneLabel,
      value: content.business.phoneDisplay,
      href: `tel:${content.business.phoneHref}`,
    },
    {
      title: content.contactPage.emailLabel,
      value: content.business.email,
      href: `mailto:${content.business.email}`,
    },
    {
      title: content.contactPage.whatsappLabel,
      value: content.business.whatsappUrl.replace('https://wa.me/', '+'),
      href: content.business.whatsappUrl,
    },
    {
      title: content.contactPage.officeLabel,
      value: content.business.addressLines.join(', '),
    },
    {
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
                    {contactMethods.map((method) => (
                      <div
                        key={method.title}
                        className="rounded-2xl border border-border/70 bg-background/80 p-4 dark:bg-slate-950/40"
                      >
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                          {method.title}
                        </p>
                        {method.href ? (
                          <a
                            href={method.href}
                            target={method.href.startsWith('http') ? '_blank' : undefined}
                            rel={
                              method.href.startsWith('http')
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
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      asChild
                      className="flex-1 bg-accent-purple text-white hover:bg-accent-purple-deep"
                    >
                      <a href={`tel:${content.business.phoneHref}`}>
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
                  <ContactForm locale={locale} />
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
