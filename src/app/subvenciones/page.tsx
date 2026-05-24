import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getSubvencions } from '@/lib/bdns'
import type { FiltresSubvencions, NivellAdmin, EstatSubvencio } from '@/lib/types'
import SubvencionesClient from '@/components/SubvencionesClient'
import { BASE_URL } from '../layout'

export const revalidate = 1800

type SP = { cerca?: string; nivell?: string; estat?: string; comunitat?: string; ordre?: string; pagina?: string }

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const sp = await searchParams
  const isFiltered = sp.cerca || sp.nivell || sp.estat || sp.comunitat
  const parts = ['Buscador de subvenciones deportivas']
  if (sp.cerca)     parts.push(`"${sp.cerca}"`)
  if (sp.nivell)    parts.push(sp.nivell)
  if (sp.comunitat) parts.push(sp.comunitat)

  return {
    title: parts.join(' · '),
    description: 'Busca subvenciones y ayudas públicas deportivas en toda España. Filtra por nivel administrativo, estado e importe. Datos BDNS/IGAE actualizados cada hora.',
    // Filtered search pages → noindex to avoid duplicate content
    robots: isFiltered ? { index: false, follow: true } : { index: true, follow: true },
    alternates: isFiltered ? {} : { canonical: `${BASE_URL}/subvenciones` },
    openGraph: { url: `${BASE_URL}/subvenciones` },
  }
}

const searchPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Buscador de subvenciones deportivas en España',
  description: 'Directorio completo de subvenciones y ayudas públicas del ámbito deportivo en España, con datos de la BDNS/IGAE.',
  url: `${BASE_URL}/subvenciones`,
  inLanguage: 'es',
  about: { '@type': 'Thing', name: 'Subvenciones deportivas España' },
}

export default async function SubvencionesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const filtres: FiltresSubvencions = {
    cerca:     sp.cerca,
    nivell:    sp.nivell    as NivellAdmin | undefined,
    estat:     sp.estat     as EstatSubvencio | undefined,
    comunitat: sp.comunitat,
    ordre:     (sp.ordre    as FiltresSubvencions['ordre']) ?? 'data_desc',
    pagina:    sp.pagina ? Number(sp.pagina) : 0,
  }

  const { resultats, total, pagina, tamany } = await getSubvencions(filtres)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(searchPageJsonLd) }} />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Buscador de subvenciones deportivas</h1>
        <p className="text-slate-500 mt-1.5">
          Ayudas para clubes, federaciones y entidades deportivas — toda España · BDNS cód. 336
        </p>
      </div>

      <Suspense fallback={<p className="text-slate-500 text-sm">Cargando…</p>}>
        <SubvencionesClient
          initialResultats={resultats}
          initialTotal={total}
          initialPagina={pagina}
          initialTamany={tamany}
        />
      </Suspense>
    </div>
  )
}
