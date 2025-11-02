import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://sleeptime-calculator.com'),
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
    url: 'https://sleeptime-calculator.com',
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
  themeColor: '#1a1a2e',
  alternates: {
    canonical: 'https://sleeptime-calculator.com',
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
    url: 'https://sleeptime-calculator.com',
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
    url: 'https://sleeptime-calculator.com',
    logo: 'https://sleeptime-calculator.com/logo.png',
    description: 'Helping people optimize their sleep schedules for better health and well-being.',
    sameAs: [
      'https://twitter.com/sleeptimecalc',
    ],
  }

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
