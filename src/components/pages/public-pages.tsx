import { CheckCircle2, Clock3, Mail, MapPin, MonitorSmartphone, Phone } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { InteractiveHero } from '@/src/components/sections/interactive-hero'
import { ServicesPreview } from '@/src/components/sections/services-preview'
import { TestimonialsSection } from '@/src/components/sections/testimonials-section'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { SectionContainer } from '@/src/components/shared/section-container'
import { PageHero } from '@/src/components/shared/page-hero'
import { FounderPortrait } from '@/src/components/shared/founder-portrait'
import { ServiceCard } from '@/src/components/shared/service-card'
import { ContactForm } from '@/src/components/forms/contact-form'
import {
  businessConfig,
  getContactValue,
  type Locale,
  type SiteContent,
} from '@/src/lib/site-content'

interface PublicPageProps {
  locale: Locale
  content: SiteContent
}

function FounderSection({ content }: Pick<PublicPageProps, 'content'>) {
  return (
    <SectionContainer>
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <FounderPortrait content={content} />
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
            {content.home.founderEyebrow}
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {content.home.founderTitle}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            {content.home.founderBody.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border/70 pt-8 sm:grid-cols-4">
            {content.home.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/55 bg-white/78 p-4 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/58 dark:shadow-black/20"
              >
                <p className="font-serif text-2xl font-bold text-accent-purple">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

export function HomePage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} content={content} />
      <main>
        <InteractiveHero locale={locale} content={content} />
        <ServicesPreview locale={locale} content={content} />
        <FounderSection content={content} />
        <TestimonialsSection content={content} />
        <ContactCTA locale={locale} content={content} />
      </main>
      <SiteFooter locale={locale} content={content} />
    </>
  )
}

export function AboutPage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} content={content} />
      <main>
        <PageHero
          subtitle={content.about.heroSubtitle}
          title={content.about.heroTitle}
          description={content.about.heroDescription}
        />

        <SectionContainer>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
            <FounderPortrait content={content} />
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
                {content.about.founderEyebrow}
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {businessConfig.founder.name}
              </h2>
              <p className="mt-2 text-lg text-brand-deep-teal dark:text-brand-teal">
                {content.brand.founderTitle}
              </p>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                {content.about.founderBody.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </SectionContainer>

        <SectionContainer className="rounded-[2rem] bg-gradient-to-br from-white via-brand-teal/5 to-accent-purple/8 shadow-xl shadow-slate-900/5 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 dark:shadow-black/20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              {content.about.missionEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {content.about.missionTitle}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {content.about.missionDescription}
            </p>
          </div>
        </SectionContainer>

        <SectionContainer>
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              {content.about.valuesEyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {content.about.valuesTitle}
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {content.values.map((value) => (
              <Card
                key={value.title}
                className="group border-white/60 bg-white/85 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-purple/30 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20"
              >
                <CardContent className="p-6">
                  <div className="mb-4 h-14 w-14 rounded-2xl bg-gradient-to-br from-brand-teal/20 to-accent-purple/20" />
                  <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </SectionContainer>

        <ContactCTA locale={locale} content={content} />
      </main>
      <SiteFooter locale={locale} content={content} />
    </>
  )
}

export function ServicesPage({ locale, content }: PublicPageProps) {
  return (
    <>
      <SiteHeader locale={locale} content={content} />
      <main>
        <PageHero
          subtitle={content.servicesPage.heroSubtitle}
          title={content.servicesPage.heroTitle}
          description={content.servicesPage.heroDescription}
        />

        <SectionContainer>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {content.services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                locale={locale}
                ctaLabel={content.ctas.primary}
                index={index}
              />
            ))}
          </div>
        </SectionContainer>

        <SectionContainer className="rounded-[2rem] bg-gradient-to-br from-slate-50 via-white to-brand-teal/8 shadow-xl shadow-slate-900/5 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 dark:shadow-black/20">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              {content.servicesPage.eyebrow}
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {content.servicesPage.processTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              {content.servicesPage.processDescription}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-4">
            {content.howItWorks.map((item) => (
              <Card
                key={item.step}
                className="relative overflow-hidden border-white/60 bg-white/88 dark:border-white/10 dark:bg-slate-900/60"
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-purple text-white shadow-lg shadow-accent-purple/20">
                    <span className="font-semibold">{item.step}</span>
                  </div>
                  <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </SectionContainer>

        <ContactCTA locale={locale} content={content} />
      </main>
      <SiteFooter locale={locale} content={content} />
    </>
  )
}

export function ContactPage({ locale, content }: PublicPageProps) {
  const phone = getContactValue('phone')
  const officeAddress = getContactValue('officeAddress')
  const officeHours = businessConfig.contact.officeHours.trim()

  const contactMethods = [
    {
      icon: Mail,
      title: content.contactMethods.email,
      description: content.contactMethods.emailDescription,
      value: businessConfig.contact.email,
      href: `mailto:${businessConfig.contact.email}`,
    },
    {
      icon: Phone,
      title: content.contactMethods.phone,
      description: content.contactMethods.phoneDescription,
      value: phone || content.contactMethods.phoneDescription,
      href: phone ? `tel:${phone}` : '',
    },
    {
      icon: MapPin,
      title: content.contactMethods.office,
      description: content.contactMethods.officeDescription,
      value: officeAddress || content.contactMethods.officeDescription,
      href: '',
    },
    {
      icon: Clock3,
      title: content.contactMethods.hours,
      description: content.contactMethods.hoursDescription,
      value: officeHours || content.contactMethods.hoursDescription,
      href: '',
    },
  ]

  return (
    <>
      <SiteHeader locale={locale} content={content} />
      <main>
        <PageHero
          subtitle={content.contactPage.heroSubtitle}
          title={content.contactPage.heroTitle}
          description={content.contactPage.heroDescription}
        />

        <SectionContainer>
          <div className="grid gap-12 lg:grid-cols-5">
            <div className="space-y-6 lg:col-span-2">
              <div>
                <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
                  {content.contactPage.eyebrow}
                </p>
                <h2 className="mb-4 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                  {content.contactPage.title}
                </h2>
                <p className="leading-relaxed text-muted-foreground">
                  {content.contactPage.description}
                </p>
              </div>

              <Card className="border-white/60 bg-white/88 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/60">
                <CardContent className="space-y-4 p-6">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent-purple">
                      {content.contactPage.consultationCardTitle}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-foreground">
                      {content.form.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {content.contactPage.consultationCardDescription}
                  </p>
                  <div className="space-y-3">
                    {[content.contactPage.officeAvailability, content.contactPage.remoteAvailability, content.contactPage.marketCoverage].map((item) => (
                      <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-border/70 bg-background/80 p-4 text-sm text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <MonitorSmartphone className="mt-0.5 h-4 w-4 shrink-0 text-accent-purple" />
                      <div>
                        <p className="font-medium text-foreground">{content.contactPage.quickEmail}</p>
                        <a href={`mailto:${businessConfig.contact.email}`} className="text-accent-purple hover:underline">
                          {businessConfig.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {contactMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <Card
                      key={method.title}
                      className="border-white/60 bg-white/88 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:border-accent-purple/30 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-black/20"
                    >
                      <CardContent className="flex items-start gap-4 p-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-purple/10 text-accent-purple">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground">{method.title}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                          {method.href ? (
                            <a href={method.href} className="mt-1 block truncate text-sm font-medium text-accent-purple hover:underline">
                              {method.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm font-medium text-foreground">{method.value}</p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-3">
              <Card className="border-white/60 bg-white/92 shadow-xl shadow-slate-900/5 dark:border-white/10 dark:bg-slate-900/65 dark:shadow-black/20">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="mb-2 font-serif text-2xl font-bold text-foreground">
                    {content.form.title}
                  </h3>
                  <p className="mb-6 text-sm text-muted-foreground">
                    {content.form.description}
                  </p>
                  <ContactForm locale={locale} content={content} />
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter locale={locale} content={content} />
    </>
  )
}
