/**
 * BDNS API service — Base de Datos Nacional de Subvenciones (IGAE)
 *
 * Fuente oficial: https://www.infosubvenciones.es/bdnstrans/GE/es/index
 * API base: https://www.infosubvenciones.es/bdnstrans/api
 *
 * Filtro clave: finalidad=336 → "Fomento y apoyo del deporte"
 * Por ley (Ley General de Subvenciones), todas las AAPP deben publicar aquí:
 * CSD · CCAA · Diputaciones · Ayuntamientos
 */

import type { Subvencio, SubvencionsResponse, FiltresSubvencions, NivellAdmin } from './types'

const BDNS_BASE = 'https://www.infosubvenciones.es/bdnstrans/api'

// ─── Mock data (usado como fallback si la API no responde) ────────────────────
const MOCK: Subvencio[] = [
  {
    id: '700001', numBDNS: '700001',
    titol: 'Subvenciones para el fomento de actividades deportivas de clubes y federaciones',
    organisme: 'Consejo Superior de Deportes',
    nivell: 'estatal', import: 5000000,
    dataPublicacio: '2026-03-10', dataFi: '2026-05-10', estat: 'convocatoria',
    provincia: null, comunitat: null,
    descripcio: 'Ayudas para el desarrollo y fomento del deporte de base y de élite a través de federaciones deportivas y clubes registrados a nivel nacional.',
    tipusBeneficiari: ['Federaciones deportivas', 'Clubes deportivos'], boletinUrl: 'https://www.boe.es', url: null,
  },
  {
    id: '700002', numBDNS: '700002',
    titol: 'Ajuts per a la promoció de l\'esport i l\'activitat física a Catalunya',
    organisme: 'Consell Català de l\'Esport – Generalitat de Catalunya',
    nivell: 'autonomic', import: 1200000,
    dataPublicacio: '2026-02-15', dataFi: '2026-04-15', estat: 'convocatoria',
    provincia: null, comunitat: 'Cataluña',
    descripcio: 'Subvencions per a entitats esportives que promoguin la pràctica de l\'esport entre la població catalana, amb especial atenció a col·lectius vulnerables i deport en edat escolar.',
    tipusBeneficiari: ['Entitats esportives', 'Associacions'], boletinUrl: null, url: null,
  },
  {
    id: '700003', numBDNS: '700003',
    titol: 'Subvenciones para la mejora de instalaciones deportivas municipales',
    organisme: 'Diputación de Barcelona',
    nivell: 'provincial', import: 800000,
    dataPublicacio: '2026-01-20', dataFi: '2026-03-20', estat: 'concessio',
    provincia: 'Barcelona', comunitat: 'Cataluña',
    descripcio: 'Subvenciones para financiar obras de renovación o mejora de instalaciones deportivas en municipios de la demarcación de Barcelona, incluida eficiencia energética.',
    tipusBeneficiari: ['Ayuntamientos', 'Entidades públicas locales'], boletinUrl: null, url: null,
  },
  {
    id: '700004', numBDNS: '700004',
    titol: 'Ayudas a escuelas deportivas y deporte escolar',
    organisme: 'Ayuntamiento de Madrid',
    nivell: 'local', import: 350000,
    dataPublicacio: '2026-03-01', dataFi: '2026-04-30', estat: 'convocatoria',
    provincia: 'Madrid', comunitat: 'Comunidad de Madrid',
    descripcio: 'Convocatoria de subvenciones para la organización de actividades de deporte escolar y escuelas deportivas en el municipio de Madrid durante la temporada 2026-2027.',
    tipusBeneficiari: ['Clubes deportivos', 'Asociaciones'], boletinUrl: null, url: null,
  },
  {
    id: '700005', numBDNS: '700005',
    titol: 'Subvencions per a esdeveniments esportius de rellevància internacional',
    organisme: 'Institut Valencià de l\'Esport – Generalitat Valenciana',
    nivell: 'autonomic', import: 600000,
    dataPublicacio: '2026-02-28', dataFi: null, estat: 'concessio',
    provincia: null, comunitat: 'Comunitat Valenciana',
    descripcio: 'Subvencions per a l\'organització d\'esdeveniments esportius de caràcter internacional, nacional i autonòmic al territori de la Comunitat Valenciana.',
    tipusBeneficiari: ['Federacions esportives', 'Empreses organitzadores'], boletinUrl: null, url: null,
  },
  {
    id: '700006', numBDNS: '700006',
    titol: 'Plan ADO — Becas para deportistas de alto rendimiento',
    organisme: 'Consejo Superior de Deportes',
    nivell: 'estatal', import: 2500000,
    dataPublicacio: '2026-01-15', dataFi: '2026-02-28', estat: 'concessio',
    provincia: null, comunitat: null,
    descripcio: 'Programa de becas del Plan ADO para deportistas de alto rendimiento en disciplinas olímpicas y paralímpicas clasificados para los Juegos Olímpicos.',
    tipusBeneficiari: ['Deportistas individuales', 'Federaciones olímpicas'], boletinUrl: null, url: null,
  },
  {
    id: '700007', numBDNS: '700007',
    titol: 'Subvenciones para modernización de infraestructura deportiva — Fondos Next Generation',
    organisme: 'Junta de Andalucía – Secretaría General del Deporte',
    nivell: 'autonomic', import: 3000000,
    dataPublicacio: '2026-03-05', dataFi: '2026-05-05', estat: 'convocatoria',
    provincia: null, comunitat: 'Andalucía',
    descripcio: 'Línea de ayudas cofinanciada con fondos Next Generation EU para la renovación y modernización de instalaciones deportivas en municipios andaluces.',
    tipusBeneficiari: ['Ayuntamientos', 'Diputaciones provinciales'], boletinUrl: null, url: null,
  },
  {
    id: '700008', numBDNS: '700008',
    titol: 'Ayudas para clubes deportivos de base y deporte amateur',
    organisme: 'Ayuntamiento de Sevilla',
    nivell: 'local', import: 180000,
    dataPublicacio: '2026-02-10', dataFi: '2026-03-10', estat: 'concessio',
    provincia: 'Sevilla', comunitat: 'Andalucía',
    descripcio: 'Subvenciones municipales para el mantenimiento de equipos de fútbol, baloncesto y atletismo de categorías inferiores en el municipio de Sevilla.',
    tipusBeneficiari: ['Clubes deportivos'], boletinUrl: null, url: null,
  },
  {
    id: '700009', numBDNS: '700009',
    titol: 'Subvencions per a la integració social a través de l\'esport',
    organisme: 'Govern de les Illes Balears – Direcció General d\'Esports',
    nivell: 'autonomic', import: 400000,
    dataPublicacio: '2026-03-12', dataFi: '2026-04-12', estat: 'convocatoria',
    provincia: null, comunitat: 'Illes Balears',
    descripcio: 'Ajuts per a programes d\'inclusió social mitjançant l\'esport, adreçats a col·lectius en risc d\'exclusió social a les Illes Balears.',
    tipusBeneficiari: ['ONGs', 'Entitats sense ànim de lucre'], boletinUrl: null, url: null,
  },
  {
    id: '700010', numBDNS: '700010',
    titol: 'Subvenciones para deporte en zonas rurales',
    organisme: 'Diputación de Teruel',
    nivell: 'provincial', import: 120000,
    dataPublicacio: '2026-01-25', dataFi: '2026-03-01', estat: 'concessio',
    provincia: 'Teruel', comunitat: 'Aragón',
    descripcio: 'Ayudas para pequeños municipios de la provincia de Teruel para fomentar la práctica deportiva y el mantenimiento de instalaciones deportivas básicas en el medio rural.',
    tipusBeneficiari: ['Ayuntamientos', 'Entidades locales menores'], boletinUrl: null, url: null,
  },
  {
    id: '700011', numBDNS: '700011',
    titol: 'Plan de ayudas para el deporte paralímpico y adaptado',
    organisme: 'Consejo Superior de Deportes',
    nivell: 'estatal', import: 1800000,
    dataPublicacio: '2026-02-01', dataFi: '2026-03-31', estat: 'convocatoria',
    provincia: null, comunitat: null,
    descripcio: 'Convocatoria de ayudas para el fomento del deporte paralímpico y adaptado a través del Comité Paralímpico Español y las federaciones de deporte adaptado.',
    tipusBeneficiari: ['Federaciones de deporte adaptado', 'Clubes de deporte adaptado'], boletinUrl: null, url: null,
  },
  {
    id: '700012', numBDNS: '700012',
    titol: 'Subvenciones para el fomento del deporte femenino e igualdad',
    organisme: 'Diputación Foral de Bizkaia',
    nivell: 'provincial', import: 250000,
    dataPublicacio: '2026-03-08', dataFi: '2026-04-30', estat: 'convocatoria',
    provincia: 'Bizkaia', comunitat: 'País Vasco',
    descripcio: 'Programa de subvenciones para promover la práctica deportiva femenina y la igualdad de género en el deporte, financiando secciones y equipos femeninos.',
    tipusBeneficiari: ['Clubes deportivos', 'Federaciones'], boletinUrl: null, url: null,
  },
]

// ─── BDNS API types ───────────────────────────────────────────────────────────
// Actual response shape from /convocatorias/busqueda and /concesiones/busqueda
interface BDNSItemRaw {
  id?: number
  numeroConvocatoria?: string | number
  codConcesion?: string | number
  descripcion?: string | null
  convocatoria?: string | null   // fallback title used in concesiones
  descripcionLeng?: string | null
  nivel1?: string   // "ESTADO" | "AUTONOMICA" | "LOCAL"
  nivel2?: string   // CCAA / province / ministry
  nivel3?: string   // specific organism name
  fechaRecepcion?: string
  fechaConcesion?: string
  importe?: number
  mrr?: boolean
  [k: string]: unknown
}

function mapNivell(nivel1?: string): NivellAdmin {
  if (!nivel1) return 'estatal'
  const n = nivel1.toUpperCase()
  if (n === 'AUTONOMICA' || n === 'AUTONÓMICA') return 'autonomic'
  if (n === 'LOCAL') return 'local'
  if (n.includes('PROV') || n.includes('DIPUT') || n.includes('INSUL') || n.includes('CABILDO')) return 'provincial'
  return 'estatal'
}

function mapItem(raw: BDNSItemRaw, estat: 'convocatoria' | 'concessio'): Subvencio {
  const id = String(raw.numeroConvocatoria ?? raw.codConcesion ?? raw.id ?? Math.random())
  const date = raw.fechaRecepcion ?? raw.fechaConcesion ?? new Date().toISOString()
  return {
    id,
    numBDNS: id,
    titol: raw.descripcion ?? raw.convocatoria ?? 'Sin título',
    organisme: raw.nivel3 ?? raw.nivel2 ?? 'Administración',
    nivell: mapNivell(raw.nivel1),
    import: raw.importe ?? null,
    dataPublicacio: date,
    dataFi: null,
    estat,
    provincia: null,
    comunitat: raw.nivel2 ?? null,
    url: `https://www.infosubvenciones.es/bdnstrans/GE/es/convocatoria;idConvocatoria=${id}`,
    descripcio: null,
    tipusBeneficiari: [],
    boletinUrl: null,
  }
}

function toDateES(isoDate: string): string {
  // Convert YYYY-MM-DD to DD/MM/YYYY expected by BDNS API
  const [y, m, d] = isoDate.split('-')
  return `${d}/${m}/${y}`
}

async function fetchBDNS(
  endpoint: 'convocatorias/busqueda' | 'concesiones/busqueda',
  params: Record<string, string>,
): Promise<{ total: number; items: Subvencio[] }> {
  const estat: 'convocatoria' | 'concessio' = endpoint === 'convocatorias/busqueda' ? 'convocatoria' : 'concessio'
  const url = new URL(`${BDNS_BASE}/${endpoint}`)
  // Base sports filter: "deporte" as keyword (BDNS API exposes no política de gasto filter)
  const baseSearch = 'deporte'
  const search = params.descripcion ? `${baseSearch} ${params.descripcion}` : baseSearch
  url.searchParams.set('descripcion', search)
  url.searchParams.set('descripcionTipoBusqueda', params.descripcionTipoBusqueda ?? '2')  // any word
  url.searchParams.set('page', params.page ?? '0')
  url.searchParams.set('pageSize', params.pageSize ?? '50')
  if (params.tipoAdministracion) url.searchParams.set('tipoAdministracion', params.tipoAdministracion)
  if (params.fechaDesde) url.searchParams.set('fechaDesde', params.fechaDesde)
  if (params.fechaHasta) url.searchParams.set('fechaHasta', params.fechaHasta)

  const res = await fetch(url.toString(), {
    headers: { Accept: 'application/json', 'User-Agent': 'Subvencionesdeportivas.com/1.0' },
    next: { revalidate: 1800 },
  })
  if (!res.ok) throw new Error(`BDNS ${res.status}`)

  const data = await res.json()
  const content: BDNSItemRaw[] = data.content ?? []
  const total: number = data.totalElements ?? content.length
  return { total, items: content.map((r) => mapItem(r, estat)) }
}

// ─── Public API ───────────────────────────────────────────────────────────────

// Maps our internal NivellAdmin to BDNS tipoAdministracion codes
const NIVELL_TO_TIPO: Record<string, string> = {
  estatal: 'C',
  autonomic: 'A',
  local: 'L',
}

export async function getSubvencions(filtres: FiltresSubvencions = {}): Promise<SubvencionsResponse> {
  const pagina = filtres.pagina ?? 0
  const tamany = 50
  // When filtering by CCAA, restrict to autonomic level for better API results
  const effectiveNivell = filtres.nivell ?? (filtres.comunitat ? 'autonomic' : undefined)

  const params: Record<string, string> = {
    page: String(pagina),
    pageSize: String(tamany),
    ...(filtres.cerca     ? { descripcion: filtres.cerca, descripcionTipoBusqueda: '1' } : {}),
    ...(effectiveNivell && NIVELL_TO_TIPO[effectiveNivell] ? { tipoAdministracion: NIVELL_TO_TIPO[effectiveNivell] } : {}),
    ...(filtres.dataDesde ? { fechaDesde: toDateES(filtres.dataDesde) } : {}),
    ...(filtres.dataFins  ? { fechaHasta: toDateES(filtres.dataFins) }  : {}),
  }

  let resultats: Subvencio[] = []
  let total = 0

  try {
    if (filtres.estat === 'concessio') {
      const r = await fetchBDNS('concesiones/busqueda', params)
      resultats = r.items; total = r.total
    } else if (filtres.estat === 'convocatoria') {
      const r = await fetchBDNS('convocatorias/busqueda', params)
      resultats = r.items; total = r.total
    } else {
      const [conv, conc] = await Promise.all([
        fetchBDNS('convocatorias/busqueda', params),
        fetchBDNS('concesiones/busqueda', params),
      ])
      resultats = [...conv.items, ...conc.items]
      total = conv.total + conc.total
    }
  } catch {
    resultats = MOCK
    total = MOCK.length
  }

  // In-memory filters not sent to API (import range, provincial level, organisme, comunitat)
  if (filtres.nivell === 'provincial') {
    resultats = resultats.filter((s) => s.nivell === 'provincial')
    total = resultats.length
  }
  if (filtres.organisme) {
    resultats = resultats.filter((s) => s.organisme === filtres.organisme)
    total = resultats.length
  }
  if (filtres.comunitat) {
    // Accent-insensitive partial match: "Cataluña" matches "GENERALITAT DE CATALUÑA"
    const needle = filtres.comunitat.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    resultats = resultats.filter((s) => {
      const hay = (s.comunitat ?? '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
      return hay.includes(needle)
    })
    total = resultats.length
  }
  if (filtres.importMin != null) {
    resultats = resultats.filter((s) => s.import !== null && s.import >= filtres.importMin!)
  }
  if (filtres.importMax != null) {
    resultats = resultats.filter((s) => s.import !== null && s.import <= filtres.importMax!)
  }

  const ordre = filtres.ordre ?? 'data_desc'
  resultats.sort((a, b) => {
    if (ordre === 'data_desc')   return b.dataPublicacio.localeCompare(a.dataPublicacio)
    if (ordre === 'data_asc')    return a.dataPublicacio.localeCompare(b.dataPublicacio)
    if (ordre === 'import_desc') return (b.import ?? 0) - (a.import ?? 0)
    if (ordre === 'import_asc')  return (a.import ?? 0) - (b.import ?? 0)
    return 0
  })

  // Each call already fetches API page `pagina`, so always take the first `tamany` items
  return { total, pagina, tamany, resultats: resultats.slice(0, tamany) }
}

export async function getSubvencio(id: string): Promise<Subvencio | null> {
  try {
    const url = new URL(`${BDNS_BASE}/convocatorias/busqueda`)
    url.searchParams.set('numeroConvocatoria', id)
    url.searchParams.set('page', '0')
    url.searchParams.set('pageSize', '1')
    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
      next: { revalidate: 1800 },
    })
    if (!res.ok) throw new Error('not found')
    const data = await res.json()
    const raw = data.content?.[0]
    if (!raw) throw new Error('empty')
    return mapItem(raw as BDNSItemRaw, 'convocatoria')
  } catch {
    return MOCK.find((s) => s.id === id) ?? null
  }
}

export interface Beneficiari {
  codConcesion: string
  beneficiario: string   // raw "NIF NOMBRE"
  nom: string            // clean name without NIF
  nif: string | null
  importe: number | null
  fechaConcesion: string
  urlBR: string | null
}

export async function getConcesionsByConvocatoria(
  numeroConvocatoria: string,
  pagina = 0,
): Promise<{ total: number; items: Beneficiari[] }> {
  try {
    const url = new URL(`${BDNS_BASE}/concesiones/busqueda`)
    url.searchParams.set('numeroConvocatoria', numeroConvocatoria)
    url.searchParams.set('page', String(pagina))
    url.searchParams.set('pageSize', '50')
    const res = await fetch(url.toString(), {
      headers: { Accept: 'application/json' },
      next: { revalidate: 1800 },
    })
    if (!res.ok) throw new Error(`BDNS ${res.status}`)
    const data = await res.json()
    const content: BDNSItemRaw[] = data.content ?? []
    const total: number = data.totalElements ?? content.length
    const items: Beneficiari[] = content.map((r) => {
      const raw = (r.beneficiario as string | undefined) ?? ''
      const spaceIdx = raw.indexOf(' ')
      const looksLikeNif = spaceIdx > 0 && spaceIdx <= 10
      const nif = looksLikeNif ? raw.slice(0, spaceIdx) : null
      const nom = looksLikeNif ? raw.slice(spaceIdx + 1) : raw
      return {
        codConcesion: String(r.codConcesion ?? r.id ?? ''),
        beneficiario: raw,
        nom: nom || raw,
        nif,
        importe: (r.importe as number | undefined) ?? null,
        fechaConcesion: (r.fechaConcesion as string | undefined) ?? '',
        urlBR: (r.urlBR as string | undefined) ?? null,
      }
    })
    return { total, items }
  } catch {
    return { total: 0, items: [] }
  }
}

export async function getEstadistiques() {
  let all: Subvencio[] = []
  let totalConvocatories = 0
  let totalConcesssions = 0
  try {
    const [conv, conc] = await Promise.all([
      fetchBDNS('convocatorias/busqueda', { page: '0', pageSize: '200' }),
      fetchBDNS('concesiones/busqueda', { page: '0', pageSize: '200' }),
    ])
    all = [...conv.items, ...conc.items]
    totalConvocatories = conv.total   // real total from API, not array length
    totalConcesssions  = conc.total
  } catch {
    all = MOCK
    totalConvocatories = MOCK.filter((s) => s.estat === 'convocatoria').length
    totalConcesssions  = MOCK.filter((s) => s.estat === 'concessio').length
  }
  if (all.length === 0) all = MOCK

  const importTotal = all.reduce((acc, s) => acc + (s.import ?? 0), 0)
  const withImport = all.filter((s) => s.import !== null)

  const porNivell = (['estatal', 'autonomic', 'provincial', 'local'] as const).map((n) => {
    const items = all.filter((s) => s.nivell === n)
    return { nivell: n, total: items.length, import: items.reduce((a, s) => a + (s.import ?? 0), 0) }
  })

  const comMap: Record<string, { total: number; import: number }> = {}
  for (const s of all) {
    const c = s.comunitat ?? 'Nacional'
    if (!comMap[c]) comMap[c] = { total: 0, import: 0 }
    comMap[c].total++
    comMap[c].import += s.import ?? 0
  }

  const orgMap: Record<string, number> = {}
  for (const s of all) orgMap[s.organisme] = (orgMap[s.organisme] ?? 0) + 1

  return {
    totalConvocatories,
    totalConcesssions,
    importTotal,
    importMig: withImport.length ? importTotal / withImport.length : 0,
    organismesMesActius: Object.entries(orgMap)
      .map(([nom, total]) => ({ nom, total }))
      .sort((a, b) => b.total - a.total).slice(0, 30),
    porNivell,
    porComunitat: Object.entries(comMap)
      .map(([comunitat, v]) => ({ comunitat, ...v }))
      .sort((a, b) => b.import - a.import),
  }
}

/**
 * Fetches all available grants from a specific organism.
 * Scans multiple API pages and filters by exact organism name.
 */
export async function getSubvenciosByOrganisme(
  nom: string,
  pagina = 0,
): Promise<SubvencionsResponse> {
  const tamany = 20
  try {
    // Scan 3 pages × 2 endpoints = up to 300 grants to find this organism's
    const pageNums = [0, 1, 2]
    const fetches = await Promise.all(
      pageNums.flatMap((p) => [
        fetchBDNS('convocatorias/busqueda', { page: String(p), pageSize: '50' }),
        fetchBDNS('concesiones/busqueda',  { page: String(p), pageSize: '50' }),
      ])
    )
    const seen = new Set<string>()
    const all: Subvencio[] = []
    for (const { items } of fetches) {
      for (const s of items) {
        if (!seen.has(s.id) && s.organisme === nom) {
          seen.add(s.id)
          all.push(s)
        }
      }
    }
    all.sort((a, b) => b.dataPublicacio.localeCompare(a.dataPublicacio))
    const start = pagina * tamany
    return { total: all.length, pagina, tamany, resultats: all.slice(start, start + tamany) }
  } catch {
    return { total: 0, pagina, tamany: 20, resultats: [] }
  }
}
