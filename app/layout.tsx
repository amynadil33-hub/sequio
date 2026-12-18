import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Manrope } from 'next/font/google'
import { Providers } from '@/components/providers'
import { siteSettings } from '@/lib/data'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: {
    default: `${siteSettings.companyName} — Fitness & Wellness Equipment Maldives`,
    template: `%s | ${siteSettings.companyName}`,
  },
  description:
    'Imported fitness, exercise and wellness equipment for homes, gyms and businesses across the Maldives. Treadmills, rowing machines, spin bikes and more with delivery island-wide.',
  generator: 'v0.app',
  metadataBase: new URL('https://sequoia.mv'),
  openGraph: {
    title: `${siteSettings.companyName} — Fitness & Wellness Equipment Maldives`,
    description:
      'Imported fitness, exercise and wellness equipment for homes, gyms and businesses across the Maldives.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#fdfbf7',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} bg-background`}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
