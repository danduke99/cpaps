import type { Metadata } from 'next'
import Image from 'next/image'
import { Shield, Heart, Users, TrendingUp } from 'lucide-react'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { Card, CardContent } from '@/components/ui/card'
import { siteConfig, values } from '@/src/lib/site-data'

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${siteConfig.fullName} and our founder ${siteConfig.founder.name}. Professional accounting services built on trust, expertise, and dedication.`,
}

const valueIcons = [Shield, Heart, Users, TrendingUp]

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          subtitle="About Us"
          title="Our Story"
          description="Building financial confidence, one client at a time."
        />

        {/* Founder Section */}
        <SectionContainer>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-2xl lg:aspect-[4/5]">
              <Image
                src="/images/placeholder.png"
                alt={siteConfig.founder.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>
            <div>
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
                Our Founder
              </p>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {siteConfig.founder.name}
              </h2>
              <p className="mt-2 text-lg text-accent-purple">
                {siteConfig.founder.title}
              </p>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                {siteConfig.founder.name.split(' ')[0]} brings years of dedicated
                experience in accounting and financial services to every client
                relationship. With a passion for helping businesses and individuals
                achieve their financial goals, {siteConfig.founder.name.split(' ')[0]}{' '}
                founded Caribbean Premier to provide personalized, professional support
                that makes a real difference.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The mission is simple: to deliver accounting services with integrity,
                expertise, and a genuine commitment to each client&apos;s success.
                Whether you&apos;re a growing business or an individual seeking financial
                clarity, Caribbean Premier is here to help you navigate your financial
                journey with confidence.
              </p>
            </div>
          </div>
        </SectionContainer>

        {/* Mission Section */}
        <SectionContainer className="bg-muted/30 dark:bg-slate-950/50">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              Our Mission
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Financial Clarity for Everyone
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe that quality accounting services should be accessible to
              everyone. Our mission is to provide professional financial support that
              helps our clients make informed decisions, achieve their goals, and build
              confidence in their financial future.
            </p>
          </div>
        </SectionContainer>

        {/* Values Section */}
        <SectionContainer>
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
              Our Values
            </p>
            <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What We Stand For
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = valueIcons[index]
              return (
                <Card
                  key={value.title}
                  className="group text-center transition-all duration-300 hover:border-accent-purple/50 hover:shadow-lg dark:bg-slate-900/50"
                >
                  <CardContent className="p-6">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-teal/20 to-accent-purple/20 text-accent-purple transition-all duration-300 group-hover:from-accent-purple group-hover:to-accent-purple-deep group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mb-2 font-serif text-xl font-semibold text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </SectionContainer>

        <ContactCTA />
      </main>
      <SiteFooter />
    </>
  )
}
