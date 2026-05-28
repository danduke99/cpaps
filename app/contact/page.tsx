import type { Metadata } from 'next'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import { SiteHeader } from '@/src/components/layout/site-header'
import { SiteFooter } from '@/src/components/layout/site-footer'
import { PageHero } from '@/src/components/shared/page-hero'
import { SectionContainer } from '@/src/components/shared/section-container'
import { ContactForm } from '@/src/components/forms/contact-form'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/src/lib/site-data'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Get in touch with ${siteConfig.fullName}. Request a quote, schedule a consultation, or reach out via phone, email, or WhatsApp.`,
}

const contactMethods = [
  {
    icon: Phone,
    title: 'Phone',
    description: 'Call us during business hours',
    value: siteConfig.contact.phone,
    href: `tel:${siteConfig.contact.phone}`,
  },
  {
    icon: Mail,
    title: 'Email',
    description: 'Send us an email anytime',
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: MapPin,
    title: 'Office',
    description: 'Visit us in person',
    value: siteConfig.contact.address,
    href: '#',
  },
  {
    icon: Clock,
    title: 'Hours',
    description: 'Monday - Friday',
    value: '9:00 AM - 5:00 PM',
    href: '#',
  },
]

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          subtitle="Contact Us"
          title="Get In Touch"
          description="Ready to take control of your finances? Reach out today for a free consultation."
        />

        <SectionContainer>
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent-purple">
                Reach Out
              </p>
              <h2 className="mb-6 font-serif text-2xl font-bold text-foreground sm:text-3xl">
                {"We're"} Here to Help
              </h2>
              <p className="mb-8 leading-relaxed text-muted-foreground">
                Have questions about our services? Want to schedule a consultation?
                {"We'd"} love to hear from you. Choose the contact method that works
                best for you.
              </p>

              <div className="space-y-4">
                {contactMethods.map((method) => {
                  const Icon = method.icon
                  return (
                    <Card
                      key={method.title}
                      className="transition-all duration-300 hover:border-accent-purple/50 dark:bg-slate-900/50"
                    >
                      <CardContent className="flex items-start gap-4 p-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-purple/10 text-accent-purple">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground">{method.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {method.description}
                          </p>
                          {method.href !== '#' ? (
                            <a
                              href={method.href}
                              className="mt-1 block truncate text-sm font-medium text-accent-purple hover:underline"
                            >
                              {method.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-sm font-medium text-foreground">
                              {method.value}
                            </p>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Quick Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="flex-1 bg-accent-purple text-white hover:bg-accent-purple-deep"
                >
                  <a href={`tel:${siteConfig.contact.phone}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 border-brand-deep-teal text-brand-deep-teal hover:bg-brand-teal/10"
                >
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <Card className="dark:bg-slate-900/50">
                <CardContent className="p-6 sm:p-8">
                  <h3 className="mb-6 font-serif text-2xl font-bold text-foreground">
                    Send Us a Message
                  </h3>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </SectionContainer>
      </main>
      <SiteFooter />
    </>
  )
}
