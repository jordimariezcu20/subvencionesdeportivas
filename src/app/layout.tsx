import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'

const BASE_URL  = 'https://subvencionesdeportivas.com'
const SITE_NAME = 'SubvDeportivas.com'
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
  ],
  authors: [{ name: SITE_NAME, url: BASE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'es_ES',
    url: BASE_URL,
    title: `${SITE_NAME} — Subvenciones deportivas en España`,
    description: DESC,
    images: [{ url: `${BASE_URL}/og.png`, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Subvenciones deportivas en España`,
    description: DESC,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  alternates: { canonical: BASE_URL },
}

const jsonLd = {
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
  publisher: { '@type': 'Organization', name: SITE_NAME, url: BASE_URL },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
