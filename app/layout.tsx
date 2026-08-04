import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { getSiteContent } from '@/src/lib/site-content'
import './globals.css'

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant-garamond',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

const defaultContent = getSiteContent('en')

export const metadata: Metadata = {
  title: {
    default: defaultContent.metadata.defaultTitle,
    template: defaultContent.metadata.titleTemplate,
  },
  description: defaultContent.metadata.description,
  keywords: [
    'accounting',
    'bookkeeping',
    'tax compliance',
    'payroll',
    'business advisory',
    'QuickBooks Online',
    'Sint Maarten accounting',
  ],
  authors: [{ name: defaultContent.business.founderName }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: defaultContent.business.shortName,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorantGaramond.variable} ${manrope.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
