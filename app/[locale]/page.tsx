import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { SiteHeader } from '@/src/components/layout/site-header'
import { InteractiveHero } from '@/src/components/sections/interactive-hero'
import { ServicesPreview } from '@/src/components/sections/services-preview'
import { TestimonialsSection } from '@/src/components/sections/testimonials-section'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { SectionContainer } from '@/src/components/shared/section-container'
import { getSiteContent } from '@/src/lib/site-content'
import { isLocale, type Locale } from '@/src/lib/i18n'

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
    title: content.metadata.defaultTitle,
    description: content.metadata.description,
  }
}

function WhyChooseSection({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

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
              <div className="mb-4 h-1.5 w-12 rounded-full bg-gradient-to-r from-brand-teal via-brand-cyan to-accent-purple" />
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

function FounderSection({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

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
            <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
              <Image
                src="/placeholder-user.jpg"
                alt={content.business.founderPlaceholderAlt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-6 text-white">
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

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  return (
    <>
      <SiteHeader locale={locale} />
      <main>
        <InteractiveHero locale={locale} />
        <ServicesPreview locale={locale} />
        <WhyChooseSection locale={locale} />
        <FounderSection locale={locale} />
        <TestimonialsSection locale={locale} />
        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
