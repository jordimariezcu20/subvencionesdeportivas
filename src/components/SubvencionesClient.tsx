'use client'

import { useState, useCallback } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Subvencio, NivellAdmin, EstatSubvencio } from '@/lib/types'
import SubvencioCard from './SubvencioCard'
import Pagination from './Pagination'

const NIVELLS: { value: NivellAdmin | ''; label: string }[] = [
  { value: '', label: 'Todos los niveles' },
  { value: 'estatal', label: 'Estatal (CSD / Ministerios)' },
  { value: 'autonomic', label: 'Autonómica (CCAA)' },
  { value: 'provincial', label: 'Provincial (Diputación)' },
  { value: 'local', label: 'Local (Ayuntamiento)' },
]

const ESTATS: { value: EstatSubvencio | ''; label: string }[] = [
  { value: '', label: 'Todos los estados' },
  { value: 'convocatoria', label: 'Convocatoria abierta' },
  { value: 'concessio', label: 'Concesión otorgada' },
]

const ORDRES = [
  { value: 'data_desc',   label: 'Más recientes' },
  { value: 'import_desc', label: 'Mayor importe' },
  { value: 'import_asc',  label: 'Menor importe' },
  { value: 'data_asc',    label: 'Más antiguos' },
]

// Canonical CCAA names — partial match against API's nivel2 values
const COMUNITATS = [
  { value: '',               label: 'Todas las CCAA' },
  { value: 'Andalucía',      label: 'Andalucía' },
  { value: 'Aragón',         label: 'Aragón' },
  { value: 'Asturias',       label: 'Asturias' },
  { value: 'Baleares',       label: 'Baleares' },
  { value: 'Canarias',       label: 'Canarias' },
  { value: 'Cantabria',      label: 'Cantabria' },
  { value: 'Castilla-La Mancha', label: 'Castilla-La Mancha' },
  { value: 'Castilla y León',    label: 'Castilla y León' },
  { value: 'Cataluña',       label: 'Cataluña' },
  { value: 'Extremadura',    label: 'Extremadura' },
  { value: 'Galicia',        label: 'Galicia' },
  { value: 'La Rioja',       label: 'La Rioja' },
  { value: 'Madrid',         label: 'Madrid' },
  { value: 'Murcia',         label: 'Murcia' },
  { value: 'Navarra',        label: 'Navarra' },
  { value: 'País Vasco',     label: 'País Vasco' },
  { value: 'Valencia',       label: 'Comunitat Valenciana' },
  { value: 'Ceuta',          label: 'Ceuta' },
  { value: 'Melilla',        label: 'Melilla' },
]

interface Props {
  initialResultats: Subvencio[]
  initialTotal: number
  initialPagina: number
  initialTamany: number
}

export default function SubvencionesClient({ initialResultats, initialTotal, initialPagina, initialTamany }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [cerca, setCerca]       = useState(searchParams.get('cerca') ?? '')
  const [nivell, setNivell]     = useState<NivellAdmin | ''>((searchParams.get('nivell') as NivellAdmin) ?? '')
  const [estat, setEstat]       = useState<EstatSubvencio | ''>((searchParams.get('estat') as EstatSubvencio) ?? '')
  const [comunitat, setComunitat] = useState(searchParams.get('comunitat') ?? '')
  const [ordre, setOrdre]       = useState(searchParams.get('ordre') ?? 'data_desc')
  const [pagina, setPagina]     = useState(initialPagina)

  const buildUrl = useCallback((overrides: Record<string, string | number>) => {
    const params = new URLSearchParams()
    const all = { cerca, nivell, estat, comunitat, ordre, pagina, ...overrides }
    if (all.cerca)     params.set('cerca',     String(all.cerca))
    if (all.nivell)    params.set('nivell',    String(all.nivell))
    if (all.estat)     params.set('estat',     String(all.estat))
    if (all.comunitat) params.set('comunitat', String(all.comunitat))
    if (all.ordre && all.ordre !== 'data_desc') params.set('ordre', String(all.ordre))
    if (Number(all.pagina) > 0) params.set('pagina', String(all.pagina))
    const qs = params.toString()
    return `/subvenciones${qs ? `?${qs}` : ''}`
  }, [cerca, nivell, estat, comunitat, ordre, pagina])

  const apply = (overrides: Record<string, string | number> = {}) => {
    router.push(buildUrl({ ...overrides, pagina: 0 }))
    setPagina(0)
  }

  const hasFilters = !!(cerca || nivell || estat || comunitat)

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0">
        <div className="card p-4 space-y-5 sticky top-20">
          <h2 className="text-sm font-semibold text-slate-900">Filtros</h2>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Búsqueda por texto</label>
            <div className="relative">
              <input
                type="search" value={cerca}
                onChange={(e) => setCerca(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && apply({ cerca })}
                placeholder="Federación, deporte, municipio…"
                className="input pr-9"
              />
              <button onClick={() => apply({ cerca })} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-700" aria-label="Buscar">
                🔍
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Nivel administrativo</label>
            <select value={nivell} onChange={(e) => { setNivell(e.target.value as NivellAdmin | ''); apply({ nivell: e.target.value }) }} className="input">
              {NIVELLS.map((n) => <option key={n.value} value={n.value}>{n.label}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Estado de la convocatoria</label>
            <select value={estat} onChange={(e) => { setEstat(e.target.value as EstatSubvencio | ''); apply({ estat: e.target.value }) }} className="input">
              {ESTATS.map((e) => <option key={e.value} value={e.value}>{e.label}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Comunidad autónoma</label>
            <select
              value={comunitat}
              onChange={(e) => { setComunitat(e.target.value); apply({ comunitat: e.target.value }) }}
              className="input"
            >
              {COMUNITATS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>

          {hasFilters && (
            <button
              onClick={() => { setCerca(''); setNivell(''); setEstat(''); setComunitat(''); router.push('/subvenciones') }}
              className="w-full text-sm text-slate-500 hover:text-brand-700 transition-colors py-1"
            >
              ✕ Limpiar filtros
            </button>
          )}
        </div>
      </aside>

      {/* Resultados */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-sm text-slate-500">
            {hasFilters ? (
              <><span className="font-semibold text-slate-900">{initialTotal.toLocaleString('es-ES')}</span> resultados</>
            ) : (
              <>Más de <span className="font-semibold text-slate-900">{initialTotal.toLocaleString('es-ES')}</span> subvenciones en la BDNS</>
            )}
          </p>
          <select value={ordre} onChange={(e) => { setOrdre(e.target.value); apply({ ordre: e.target.value }) }} className="input w-auto text-sm">
            {ORDRES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>

        {initialResultats.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-semibold text-slate-900 mb-1">Sin resultados</p>
            <p className="text-sm text-slate-500">Prueba con otras palabras clave o elimina los filtros.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {initialResultats.map((s) => <SubvencioCard key={s.id} subvencio={s} />)}
          </div>
        )}

        <Pagination
          pagina={pagina} total={initialTotal} tamany={initialTamany}
          onChange={(p) => { setPagina(p); router.push(buildUrl({ pagina: p })) }}
        />
      </div>
    </div>
  )
}
