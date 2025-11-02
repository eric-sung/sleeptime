import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import GoogleAnalytics from './components/GoogleAnalytics'
import GoogleAdsense from './components/GoogleAdsense'

const plusJakartaSans = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta-sans',
})

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-DW3FGZ7YDP'
const ADSENSE_ID = process.env.NEXT_PUBLIC_ADSENSE_ID || 'ca-pub-7708899067169732'

export const metadata: Metadata = {
  metadataBase: new URL('https://sleeptimecaculator.pro'),
  title: 'Sleep Time Calculator - Optimize Your Sleep Schedule',
  description: 'Calculate the perfect sleep and wake times based on your age, body type, and gender. Get personalized sleep recommendations for better rest and health.',
  keywords: 'sleep calculator, sleep time, wake time, sleep schedule, sleep cycles, sleep optimization, bedtime calculator',
  authors: [{ name: 'Sleep Time Calculator' }],
  creator: 'Sleep Time Calculator',
  publisher: 'Sleep Time Calculator',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Sleep Time Calculator - Optimize Your Sleep Schedule',
    description: 'Calculate the perfect sleep and wake times based on your age, body type, and gender.',
    url: 'https://sleeptimecaculator.pro',
    siteName: 'Sleep Time Calculator',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sleep Time Calculator',
    description: 'Calculate the perfect sleep and wake times for optimal rest.',
    creator: '@sleeptimecalc',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#1e1b4b',
  alternates: {
    canonical: 'https://sleeptimecaculator.pro',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Sleep Time Calculator',
    applicationCategory: 'HealthApplication',
    description: 'Calculate the perfect sleep and wake times based on your age, body type, and gender. Get personalized sleep recommendations for better rest and health.',
    url: 'https://sleeptimecaculator.pro',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript. Requires HTML5.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Calculate optimal sleep time',
      'Calculate optimal wake time',
      'Personalized recommendations based on age, body type, and gender',
      'Sleep cycle analysis',
      'Sleep stages breakdown',
      'Calculation history tracking',
    ],
    author: {
      '@type': 'Organization',
      name: 'Sleep Time Calculator',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '1250',
    },
  }

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Sleep Time Calculator',
    url: 'https://sleeptimecaculator.pro',
    logo: 'https://sleeptimecaculator.pro/logo.png',
    description: 'Helping people optimize their sleep schedules for better health and well-being.',
    sameAs: [
      'https://twitter.com/sleeptimecalc',
    ],
  }

  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className={plusJakartaSans.className}>
        {GA_MEASUREMENT_ID && <GoogleAnalytics GA_MEASUREMENT_ID={GA_MEASUREMENT_ID} />}
        {ADSENSE_ID && <GoogleAdsense ADSENSE_ID={ADSENSE_ID} />}
        {children}
      </body>
    </html>
  )
}
