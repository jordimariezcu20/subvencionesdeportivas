import type { Metadata } from 'next'
import Link from 'next/link'
import { getEstadistiques } from '@/lib/bdns'
import { organismeUrl } from '@/lib/utils'
import { BASE_URL } from '../layout'

export const revalidate = 1800

export const metadata: Metadata = {
  title: 'Organismos que conceden subvenciones deportivas en España',
  description: 'Listado de administraciones públicas que más subvenciones deportivas conceden en España: CSD, CCAA, diputaciones y ayuntamientos. Datos BDNS/IGAE.',
  alternates: { canonical: `${BASE_URL}/organismos` },
  openGraph: { url: `${BASE_URL}/organismos` },
}

export default async function OrganismosPage() {
  const stats = await getEstadistiques()

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-700 transition-colors">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700">Organismos</span>
      </nav>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Organismos que conceden subvenciones deportivas
        </h1>
        <p className="text-slate-500 mt-1.5">
          Administraciones públicas más activas — BDNS/IGAE · Política de Gasto 336
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.organismesMesActius.map((org, i) => (
          <Link
            key={org.nom}
            href={organismeUrl(org.nom)}
            className="card-hover flex items-center gap-4 p-5"
          >
            <span
              className="text-2xl font-bold text-slate-200 w-8 shrink-0 text-center"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-slate-900 line-clamp-2 leading-snug">{org.nom}</p>
              <p className="text-sm text-slate-500 mt-1">
                {org.total} subvenciones deportivas
              </p>
            </div>
            <span className="text-sm text-brand-600 shrink-0">Ver →</span>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-brand-100 bg-brand-50 p-5">
        <p className="text-sm text-brand-700 leading-relaxed">
          Listado de los organismos más activos en la concesión de subvenciones deportivas
          según la <strong>Base de Datos Nacional de Subvenciones (BDNS)</strong>, filtrado
          por la Política de Gasto 336 — «Fomento y apoyo del deporte».
        </p>
      </div>
    </div>
  )
}
