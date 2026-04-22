import Link from 'next/link'
import type { Metadata } from 'next'
import { getSubvencions, getEstadistiques } from '@/lib/bdns'
import SubvencioCard from '@/components/SubvencioCard'
import StatsCard from '@/components/StatsCard'
import { formatImport } from '@/lib/utils'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Subvenciones deportivas en España — Buscador BDNS',
  description: 'Encuentra todas las subvenciones y ayudas públicas del ámbito deportivo en España: CSD, CCAA, diputaciones y ayuntamientos. Datos oficiales BDNS/IGAE.',
}

export default async function HomePage() {
  const [dadesInici, stats] = await Promise.all([
    getSubvencions({ ordre: 'data_desc' }),
    getEstadistiques(),
  ])
  const ultimes = dadesInici.resultats.slice(0, 6)

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700 mb-6 border border-brand-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              Datos en tiempo real · BDNS / IGAE España
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4 text-slate-900">
              Todas las subvenciones{' '}
              <span className="text-brand-700">deportivas</span>{' '}
              de España
            </h1>

            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Busca ayudas públicas para clubes, federaciones y entidades deportivas.
              Datos de la BDNS filtrados por{' '}
              <strong className="text-brand-800">Política de Gasto 336 — Fomento y apoyo del deporte</strong>.
            </p>

            <form action="/subvenciones" method="GET" className="flex gap-2 max-w-lg">
              <input
                type="search" name="cerca"
                placeholder="Busca por organismo, deporte, municipio…"
                className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                autoComplete="off"
              />
              <button type="submit" className="shrink-0 rounded-xl bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors shadow-sm">
                Buscar
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-4">
              {[
                { label: 'Estatal',    href: '/subvenciones?nivell=estatal' },
                { label: 'Autonómica', href: '/subvenciones?nivell=autonomic' },
                { label: 'Provincial', href: '/subvenciones?nivell=provincial' },
                { label: 'Local',      href: '/subvenciones?nivell=local' },
              ].map((f) => (
                <Link key={f.label} href={f.href}
                  className="rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-medium text-brand-700 hover:bg-brand-50 transition-colors">
                  {f.label}
                </Link>
              ))}
              <Link href="/subvenciones?estat=convocatoria"
                className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100 transition-colors">
                ✓ Convocatorias abiertas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────────── */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatsCard label="Convocatorias activas" value={String(stats.totalConvocatories)} icon="📢" color="emerald" />
            <StatsCard label="Concesiones otorgadas" value={String(stats.totalConcesssions)} icon="✅" color="blue" />
            <StatsCard label="Importe total" value={formatImport(stats.importTotal)} sublabel="En datos disponibles" icon="💰" color="sky" />
            <StatsCard label="Importe medio" value={formatImport(stats.importMig)} sublabel="Por subvención" icon="📊" color="violet" />
          </div>
        </div>
      </section>

      {/* ── Últimas subvenciones ─────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Últimas subvenciones</h2>
            <p className="text-sm text-slate-500 mt-0.5">Las más recientes publicadas en la BDNS</p>
          </div>
          <Link href="/subvenciones" className="btn-secondary hidden sm:inline-flex">Ver todas →</Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ultimes.map((s) => <SubvencioCard key={s.id} subvencio={s} />)}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link href="/subvenciones" className="btn-secondary">Ver todas las subvenciones →</Link>
        </div>
      </section>

      {/* ── Cómo funciona ────────────────────────────────────────────── */}
      <section className="bg-brand-50 border-y border-brand-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">¿Cómo funciona?</h2>
          <p className="text-slate-500 text-sm text-center mb-10 max-w-lg mx-auto">
            Agregamos datos de todas las administraciones públicas en un único buscador.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { icon: '🏛️', title: 'Fuente oficial', body: 'Todos los datos provienen de la BDNS (IGAE), la base de datos oficial donde todas las AAPP publican por ley sus convocatorias y concesiones.' },
              { icon: '⚙️', title: 'Filtrado automático', body: 'Aplicamos el código funcional 336 (Fomento y apoyo del deporte) para mostrar solo subvenciones deportivas: clubes, federaciones y entidades.' },
              { icon: '🗺️', title: 'Cobertura nacional', body: 'Incluye CSD, todas las CCAA, diputaciones y ayuntamientos. Desde el Consejo Superior de Deportes hasta pequeños municipios de toda España.' },
            ].map((s) => (
              <div key={s.title} className="rounded-xl border border-brand-200 bg-white p-6 shadow-sm">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Organismos más activos ───────────────────────────────────── */}
      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Organismos más activos</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stats.organismesMesActius.map((org) => (
            <Link
              key={org.nom}
              href={`/subvenciones?cerca=${encodeURIComponent(org.nom)}`}
              className="card-hover flex items-center justify-between p-4"
            >
              <span className="text-sm font-medium text-slate-700 line-clamp-1 mr-3">{org.nom}</span>
              <span className="shrink-0 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                {org.total} subv.
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
