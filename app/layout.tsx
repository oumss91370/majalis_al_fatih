import type { Metadata } from 'next'
import { Poppins, Open_Sans } from 'next/font/google'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://majlisalfatih.com'),
  title: {
    default: 'Majlis al-Fatih — Cours d\'Islam gratuits en français',
    template: '%s — Majlis al-Fatih',
  },
  description:
    "Institut islamique sunnite francophone proposant des cours gratuits de fiqh malikite, 'aqidah sunnite et tasawwuf. La porte vers les connaissances essentielles de l'Islam.",
  keywords: [
    'islam',
    'cours islam gratuit',
    'cours islam français',
    'fiqh malikite',
    'aqidah sunnite',
    'tasawwuf',
    'jurisprudence islamique',
    'croyance islamique',
    'majlis al fatih',
    'institut islamique francophone',
    'apprendre islam en français',
  ],
  openGraph: {
    siteName: 'Majlis al-Fatih',
    locale: 'fr_FR',
    type: 'website',
    url: 'https://majlisalfatih.com',
    images: [
      {
        url: '/images/logo-majlis-al-fatih.png',
        width: 800,
        height: 800,
        alt: 'Majlis al-Fatih — Institut islamique francophone',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Majlis al-Fatih — Cours d\'Islam gratuits en français',
    description: "Institut islamique sunnite francophone proposant des cours gratuits de fiqh malikite, 'aqidah et tasawwuf.",
    images: ['/images/logo-majlis-al-fatih.png'],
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
  alternates: {
    canonical: 'https://majlisalfatih.com',
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Majlis al-Fatih',
  url: 'https://majlisalfatih.com',
  logo: 'https://majlisalfatih.com/images/logo-majlis-al-fatih.png',
  description:
    "Institut islamique sunnite francophone proposant des cours gratuits de fiqh malikite, 'aqidah sunnite et tasawwuf.",
  founder: {
    '@type': 'Person',
    name: 'Abdullah Gallant',
  },
  inLanguage: 'fr',
  sameAs: [],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${poppins.variable} ${openSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
