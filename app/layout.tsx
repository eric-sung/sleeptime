import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sleep Time Calculator - Optimize Your Sleep Schedule',
  description: 'Calculate the perfect sleep and wake times based on your age, body type, and gender. Get personalized sleep recommendations for better rest and health.',
  keywords: 'sleep calculator, sleep time, wake time, sleep schedule, sleep cycles, sleep optimization, bedtime calculator',
  authors: [{ name: 'Sleep Time Calculator' }],
  openGraph: {
    title: 'Sleep Time Calculator - Optimize Your Sleep Schedule',
    description: 'Calculate the perfect sleep and wake times based on your age, body type, and gender.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sleep Time Calculator',
    description: 'Calculate the perfect sleep and wake times for optimal rest.',
  },
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#1a1a2e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
