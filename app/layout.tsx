import "@fontsource-variable/plus-jakarta-sans"
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { siteUrl } from '@/lib/jobready-data'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'JobReady Business Outsourcing | Operations that move business forward',
    template: '%s | JobReady Business Outsourcing',
  },
  description: 'JobReady Business Outsourcing supports startups and service industries with business process outsourcing, customer operations, travel and hospitality services, workforce support, technology operations and India market representation.',
  applicationName: 'JobReady Business Outsourcing',
  category: 'Business services',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'JobReady Business Outsourcing',
    title: 'JobReady Business Outsourcing | Operations that move business forward',
    description: 'People, process and practical technology for ambitious teams and service industries.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JobReady Business Outsourcing',
    description: 'The back-office of the future: agile, global and precise.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1D36F4',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
