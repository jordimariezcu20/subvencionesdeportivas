import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

export const BASE_URL  = 'https://subvencionesdeportivas.com'
export const SITE_NAME = 'SubvDeportivas.com'
const DESC = 'Buscador de subvenciones y ayudas públicas del ámbito deportivo en España. Datos oficiales de la BDNS (IGAE), filtrados por Política de Gasto 336 — Fomento y apoyo del deporte.'

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE_NAME} — Subvenciones deportivas en España`,
    template: `%s · ${SITE_NAME}`,
  },
  description: DESC,
  keywords: [
    'subvenciones deporte España', 'ayudas deportivas', 'BDNS deporte',
    'subvenciones clubes deportivos', 'ayudas federaciones deportivas',
    'convocatorias deporte', 'financiación deporte', 'IGAE subvenciones',
    'política de gasto 336', 'ayudas públicas deporte',
    'subvenciones federaciones', 'ayudas municipales deporte',
  ],
  authors: [{ name: SITE_NAME, url: BASE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'es_ES',
    url: BASE_URL,
    title: `${SITE_NAME} — Subvenciones deportivas en España`,
    description: DESC,
    images: [{ url: `${BASE_URL}/og.png`, width: 1200, height: 630, alt: `${SITE_NAME} — Buscador de subvenciones deportivas` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Subvenciones deportivas en España`,
    description: DESC,
    images: [`${BASE_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  // canonical is set per-page — no global canonical here to avoid wrong inheritance
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: BASE_URL,
    description: DESC,
    inLanguage: 'es',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/subvenciones?cerca={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: BASE_URL,
    description: DESC,
    logo: { '@type': 'ImageObject', url: `${BASE_URL}/og.png` },
    sameAs: [],
  },
]

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://www.infosubvenciones.es" />
        <link rel="dns-prefetch" href="https://www.infosubvenciones.es" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-white">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Umami Analytics */}
        <script defer src="https://umami-production-c3fa.up.railway.app/script.js" data-website-id="c6960502-89ec-463b-935b-8c20371e3f00" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
