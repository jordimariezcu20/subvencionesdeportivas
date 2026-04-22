import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getSubvencions } from '@/lib/bdns'
import type { FiltresSubvencions, NivellAdmin, EstatSubvencio } from '@/lib/types'
import SubvencionesClient from '@/components/SubvencionesClient'

export const revalidate = 3600

type SP = { cerca?: string; nivell?: string; estat?: string; ordre?: string; pagina?: string }

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const sp = await searchParams
  const parts = ['Buscador de subvenciones deportivas']
  if (sp.cerca)  parts.push(`"${sp.cerca}"`)
  if (sp.nivell) parts.push(sp.nivell)
  return {
    title: parts.join(' · '),
    description: 'Busca subvenciones y ayudas públicas deportivas en toda España. Filtra por nivel administrativo, estado e importe. Datos BDNS/IGAE.',
    robots: (sp.cerca || sp.nivell) ? { index: false } : { index: true },
  }
}

export default async function SubvencionesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const filtres: FiltresSubvencions = {
    cerca:  sp.cerca,
    nivell: sp.nivell as NivellAdmin | undefined,
    estat:  sp.estat  as EstatSubvencio | undefined,
    ordre:  (sp.ordre as FiltresSubvencions['ordre']) ?? 'data_desc',
    pagina: sp.pagina ? Number(sp.pagina) : 0,
  }

  const { resultats, total, pagina, tamany } = await getSubvencions(filtres)

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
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
