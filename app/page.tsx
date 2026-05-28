import Image from 'next/image'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { InteractiveHero } from '@/src/components/sections/interactive-hero'
import { ServicesPreview } from '@/src/components/sections/services-preview'
import { TestimonialsSection } from '@/src/components/sections/testimonials-section'
import { ContactCTA } from '@/src/components/shared/contact-cta'
import { SectionContainer } from '@/src/components/shared/section-container'
import { siteConfig } from '@/src/lib/site-data'

// Founder/Trust Section Component
function FounderSection() {
  return (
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
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-serif text-2xl font-semibold text-white">
              {siteConfig.founder.name}
            </p>
            <p className="text-brand-teal">{siteConfig.founder.title}</p>
          </div>
        </div>
        <div>
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
            Meet Our Founder
          </p>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Your Partner in Financial Success
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            With years of experience in accounting and financial services,{' '}
            {siteConfig.founder.name.split(' ')[0]} founded Caribbean Premier with a
            simple mission: to provide personalized, professional support that helps
            individuals and businesses achieve financial clarity and confidence.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We believe that everyone deserves access to quality accounting services,
            delivered with care and expertise. Our approach combines traditional
            professionalism with modern solutions, ensuring you get the best of both
            worlds.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
            <div>
              <p className="font-serif text-3xl font-bold text-accent-purple">10+</p>
              <p className="text-sm text-muted-foreground">Years Experience</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-accent-purple">500+</p>
              <p className="text-sm text-muted-foreground">Clients Served</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-accent-purple">98%</p>
              <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-accent-purple">24/7</p>
              <p className="text-sm text-muted-foreground">Support Available</p>
            </div>
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <InteractiveHero />
        <ServicesPreview />
        <FounderSection />
        <TestimonialsSection />
        <ContactCTA />
      </main>
      <SiteFooter />
    </>
  )
}
