import type { Metadata } from 'next'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { ServiceCard } from '@/src/components/shared/service-card'
import { Card, CardContent } from '@/components/ui/card'
import { services, howItWorks, siteConfig } from '@/src/lib/site-data'

export const metadata: Metadata = {
  title: 'Services',
  description: `Professional accounting services including bookkeeping, tax preparation, payroll, financial statements, and business advisory from ${siteConfig.name}.`,
}

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          subtitle="Our Services"
          title="How We Can Help"
          description="Comprehensive accounting and professional services tailored to your unique needs."
        />

        {/* Services Grid */}
        <SectionContainer>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </SectionContainer>

        {/* How It Works Section */}
        <SectionContainer className="bg-muted/30 dark:bg-slate-950/50">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              Our Process
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Getting started with Caribbean Premier is simple. Here&apos;s what you can
              expect when you work with us.
            </p>
          </div>

          <div className="relative">
            {/* Connection line - visible on larger screens */}
            <div className="absolute left-1/2 top-12 hidden h-[calc(100%-6rem)] w-px -translate-x-1/2 bg-gradient-to-b from-brand-teal via-accent-purple to-brand-cyan lg:block" />

            <div className="grid gap-8 lg:grid-cols-4">
              {howItWorks.map((item, index) => (
                <Card
                  key={item.step}
                  className="relative overflow-hidden dark:bg-slate-900/50"
                >
                  <CardContent className="p-6">
                    {/* Step number */}
                    <div className="absolute -right-2 -top-2 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple/10 to-brand-teal/10">
                      <span className="font-serif text-3xl font-bold text-accent-purple/50">
                        {item.step}
                      </span>
                    </div>
                    <div className="relative z-10">
                      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent-purple text-white">
                        <span className="font-semibold">{item.step}</span>
                      </div>
                      <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </SectionContainer>

        <ContactCTA />
      </main>
      <SiteFooter />
    </>
  )
}
