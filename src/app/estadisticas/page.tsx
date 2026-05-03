import type { Metadata } from 'next'
import Link from 'next/link'
import { getEstadistiques } from '@/lib/bdns'
import { formatImport, labelNivell, colorNivell } from '@/lib/utils'
import type { NivellAdmin } from '@/lib/types'
import { BASE_URL } from '../layout'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Estadísticas de subvenciones deportivas en España',
  description: 'Análisis estadístico de las subvenciones deportivas públicas en España: distribución por nivel administrativo, comunidad autónoma e importes totales. Datos BDNS/IGAE.',
  alternates: { canonical: `${BASE_URL}/estadisticas` },
  openGraph: { url: `${BASE_URL}/estadisticas` },
}

export default async function EstadistiquesPage() {
  const stats = await getEstadistiques()

  const maxImportNivell = Math.max(...stats.porNivell.map((n) => n.import))
  const maxImportCom    = Math.max(...stats.porComunitat.map((c) => c.import))

  const datasetJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Estadísticas de subvenciones deportivas en España',
    description: 'Datos estadísticos sobre convocatorias y concesiones de subvenciones del ámbito deportivo en España, extraídos de la Base de Datos Nacional de Subvenciones (BDNS/IGAE).',
    url: `${BASE_URL}/estadisticas`,
    inLanguage: 'es',
    creator: { '@type': 'Organization', name: 'SubvDeportivas.com', url: BASE_URL },
    license: 'https://www.infosubvenciones.es/bdnstrans/GE/es/avisolegal',
    temporalCoverage: '2000/..',
    spatialCoverage: { '@type': 'Place', name: 'España' },
    about: { '@type': 'Thing', name: 'Subvenciones deportivas públicas en España' },
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd) }} />

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-900">Estadísticas de subvenciones deportivas</h1>
        <p className="text-slate-500 mt-1.5">
          Análisis de subvenciones deportivas en España · Política de Gasto 336 · BDNS/IGAE
        </p>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Total subvenciones', value: String(stats.totalConvocatories + stats.totalConcesssions), icon: '📋' },
          { label: 'Convocatorias',       value: String(stats.totalConvocatories), icon: '📢' },
          { label: 'Concesiones',         value: String(stats.totalConcesssions),  icon: '✅' },
          { label: 'Importe total',       value: formatImport(stats.importTotal),  icon: '💰' },
        ].map((s) => (
          <div key={s.label} className="card p-5 flex items-center gap-3">
            <span className="text-2xl" aria-hidden="true">{s.icon}</span>
            <div>
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className="text-xl font-bold text-slate-900">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Por nivel administrativo */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-5">Por nivel administrativo</h2>
          <div className="space-y-4">
            {stats.porNivell.map((n) => (
              <div key={n.nivell}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${colorNivell(n.nivell as NivellAdmin)}`}>
                    {labelNivell(n.nivell as NivellAdmin)}
                  </span>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-slate-900">{formatImport(n.import)}</span>
                    <span className="text-xs text-slate-400 ml-2">({n.total} subv.)</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-valuenow={n.import} aria-valuemax={maxImportNivell}>
                  <div
                    className="h-full rounded-full bg-brand-600 transition-all duration-500"
                    style={{ width: `${maxImportNivell > 0 ? (n.import / maxImportNivell) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Por comunidad autónoma */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-5">Por comunidad autónoma</h2>
          <div className="space-y-3">
            {stats.porComunitat.slice(0, 8).map((c) => (
              <div key={c.comunitat}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-700 truncate mr-2">{c.comunitat}</span>
                  <div className="text-right shrink-0">
                    <span className="text-sm font-semibold text-slate-900">{formatImport(c.import)}</span>
                    <span className="text-xs text-slate-400 ml-1.5">({c.total})</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all duration-500"
                    style={{ width: `${maxImportCom > 0 ? (c.import / maxImportCom) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organismos más activos */}
        <div className="card p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900 mb-5">Organismos más activos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {stats.organismesMesActius.map((org, i) => (
              <Link
                key={org.nom}
                href={`/subvenciones?cerca=${encodeURIComponent(org.nom)}`}
                className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 hover:border-brand-200 hover:bg-brand-50 transition-colors"
              >
                <span className="text-lg font-bold text-slate-200 w-6 text-center shrink-0" aria-hidden="true">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800 truncate">{org.nom}</p>
                  <p className="text-xs text-slate-400">{org.total} subvenciones deportivas</p>
                </div>
                <span className="text-xs text-brand-600 shrink-0">Ver →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/subvenciones" className="btn-primary">Ver todas las subvenciones deportivas</Link>
        <Link href="/subvenciones?estat=convocatoria" className="btn-secondary">Convocatorias abiertas ahora</Link>
      </div>

      {/* Nota metodológica */}
      <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50 p-5">
        <h3 className="text-sm font-semibold text-brand-900 mb-2">Nota metodológica</h3>
        <p className="text-sm text-brand-700 leading-relaxed">
          Los datos provienen de la <strong>Base de Datos Nacional de Subvenciones (BDNS)</strong> de la IGAE,
          filtrados por la <strong>Política de Gasto 336</strong> — «Fomento y apoyo del deporte».
          Por la Ley General de Subvenciones, todas las administraciones públicas están obligadas a publicar
          sus ayudas en este sistema: Administración General del Estado, CCAA, Diputaciones y Ayuntamientos.
        </p>
      </div>
    </div>
  )
}
