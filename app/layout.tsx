import type { Metadata } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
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

export const metadata: Metadata = {
  title: {
    default: 'Caribbean Premier | Accounting & Professional Services',
    template: '%s | Caribbean Premier',
  },
  description:
    'Professional accounting and business services for individuals and businesses in the Caribbean. Bookkeeping, tax preparation, payroll, and advisory services.',
  keywords: [
    'accounting',
    'bookkeeping',
    'tax preparation',
    'payroll',
    'business advisory',
    'Caribbean',
    'professional services',
  ],
  authors: [{ name: "D'Arcy Duffis Duke" }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Caribbean Premier',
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
