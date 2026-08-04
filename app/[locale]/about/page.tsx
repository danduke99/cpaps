import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { SiteHeader } from '@/src/components/layout/site-header'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { PageHero } from '@/src/components/shared/page-hero'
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
    title: content.about.meta.title,
    description: content.about.meta.description,
  }
}

function WhyChooseMini({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale)

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {content.whyChoose.map((item) => (
        <Card key={item.title} className="border-border/70 bg-background/90 dark:bg-slate-900/60">
          <CardContent className="p-5">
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
  )
}

export default async function AboutLocalePage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  if (!isLocale(locale)) {
    notFound()
  }

  const content = getSiteContent(locale)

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
                <div className="relative aspect-[4/3] bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
                  <Image
                    src="/placeholder-user.jpg"
                    alt={content.business.founderPlaceholderAlt}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent p-6 text-white">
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

        <SectionContainer className="bg-muted/40 dark:bg-slate-950/60">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-teal">
              {content.home.whyEyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {content.home.whyTitle}
            </h2>
          </div>
          <div className="mt-10">
            <WhyChooseMini locale={locale} />
          </div>
        </SectionContainer>

        <ContactCTA locale={locale} />
      </main>
      <SiteFooter locale={locale} />
    </>
  )
}
