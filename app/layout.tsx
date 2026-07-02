import type { Metadata } from 'next'
import { Barlow, Bebas_Neue } from 'next/font/google'
import './globals.css'
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import JsonLd from '@/components/JsonLd'
import { localBusinessSchema, organizationSchema, websiteSchema } from '@/lib/seo'
import { COMPANY_NAME, SITE_URL } from '@/lib/constants'

const barlow = Barlow({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
})

const bebas = Bebas_Neue({
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL.startsWith('http') ? SITE_URL : 'http://localhost:3000'),
  applicationName: COMPANY_NAME,
  title: `${COMPANY_NAME} | [TAGLINE]`,
  description: '[SITE_DESCRIPTION]',
  keywords: '[KEYWORD_1], [KEYWORD_2], [KEYWORD_3]',
  alternates: {
    canonical: SITE_URL,
  },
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
    title: `${COMPANY_NAME} | [TAGLINE]`,
    description: '[OG_DESCRIPTION]',
    type: 'website',
    url: SITE_URL,
    siteName: COMPANY_NAME,
    locale: 'en_GB',
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 675,
        alt: '[OG_IMAGE_ALT]',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY_NAME} | [TAGLINE]`,
    description: '[OG_DESCRIPTION]',
    images: [`${SITE_URL}/og-image.png`],
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png' }],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd id="website-schema" data={websiteSchema()} />
        <JsonLd id="organization-schema" data={organizationSchema()} />
        <JsonLd id="local-business-schema" data={localBusinessSchema()} />
      </head>
      <body className={`${barlow.variable} ${bebas.variable} font-sans antialiased`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
