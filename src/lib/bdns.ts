/**
 * BDNS API service — Base de Datos Nacional de Subvenciones (IGAE)
 *
 * Fuente oficial: https://www.pap.hacienda.gob.es/bdnstrans/GE/es/index
 * Documentación API: https://www.pap.hacienda.gob.es/bdnstrans/GE/es/descargas
 *
 * Filtro clave: vpGasto=336 → "Fomento y apoyo del deporte"
 * Por ley (Ley General de Subvenciones), todas las AAPP deben publicar aquí:
 * CSD · CCAA · Diputaciones · Ayuntamientos
 */

import type { Subvencio, SubvencionsResponse, FiltresSubvencions, NivellAdmin } from './types'

const BDNS_BASE = 'https://www.pap.hacienda.gob.es/bdnstrans/GE/es'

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
interface BDNSRaw {
  numBDNS?: string; id?: string | number
  titulo?: string; denominacion?: string
  organo?: string; organismo?: string
  descripcion?: string
  importeTotal?: number; importe?: number
  fechaPublicacion?: string; fechaFin?: string; fechaCierre?: string
  nivelAdministracion?: string; nivel?: string
  provincia?: string; region?: string; comunidadAutonoma?: string
  tipoBeneficiario?: string[]; tiposBeneficiarios?: string[]
  urlBoletin?: string; url?: string
}

function mapNivell(raw?: string): NivellAdmin {
  if (!raw) return 'estatal'
  const r = raw.toLowerCase()
  if (r.includes('auto') || r.includes('ccaa') || r.includes('regional')) return 'autonomic'
  if (r.includes('prov') || r.includes('diput') || r.includes('insul')) return 'provincial'
  if (r.includes('local') || r.includes('munic') || r.includes('ayunt')) return 'local'
  return 'estatal'
}

function mapRaw(raw: BDNSRaw, estat: 'convocatoria' | 'concessio'): Subvencio {
  return {
    id: String(raw.numBDNS ?? raw.id ?? Math.random()),
    numBDNS: String(raw.numBDNS ?? raw.id ?? ''),
    titol: raw.titulo ?? raw.denominacion ?? 'Sin título',
    organisme: raw.organo ?? raw.organismo ?? 'Administración',
    nivell: mapNivell(raw.nivelAdministracion ?? raw.nivel),
    import: raw.importeTotal ?? raw.importe ?? null,
    dataPublicacio: raw.fechaPublicacion ?? new Date().toISOString(),
    dataFi: raw.fechaFin ?? raw.fechaCierre ?? null,
    estat,
    provincia: raw.provincia ?? null,
    comunitat: raw.region ?? raw.comunidadAutonoma ?? null,
    url: raw.url ?? null,
    descripcio: raw.descripcion ?? null,
    tipusBeneficiari: raw.tipoBeneficiario ?? raw.tiposBeneficiarios ?? [],
    boletinUrl: raw.urlBoletin ?? null,
  }
}

async function fetchBDNS(
  endpoint: 'convocatorias' | 'concesiones',
  params: Record<string, string>,
): Promise<{ total: number; items: Subvencio[] }> {
  const url = new URL(`${BDNS_BASE}/${endpoint}`)
  url.searchParams.set('vpGasto', '336')       // Política de Gasto 336 = Deportes
  url.searchParams.set('numPagina', params.numPagina ?? '0')
  url.searchParams.set('paginaTamanyo', params.paginaTamanyo ?? '25')
  if (params.fechaDesde) url.searchParams.set('fechaDesde', params.fechaDesde)
  if (params.fechaHasta) url.searchParams.set('fechaHasta', params.fechaHasta)
  if (params.region) url.searchParams.set('region', params.region)
  if (params.provincia) url.searchParams.set('provincia', params.provincia)

  const res = await fetch(url.toString(), {
    headers: { Accept: 'application/json', 'User-Agent': 'Subvencionesdeportivas.com/1.0' },
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error(`BDNS ${res.status}`)

  const data = await res.json()
  const raw: BDNSRaw[] = data.content ?? data.convocatorias ?? data.concesiones ?? data.items ?? []
  const total: number = data.totalElements ?? data.totalElementos ?? data.total ?? raw.length
  const estat = endpoint === 'convocatorias' ? 'convocatoria' : 'concessio'
  return { total, items: raw.map((r) => mapRaw(r, estat)) }
}

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getSubvencions(filtres: FiltresSubvencions = {}): Promise<SubvencionsResponse> {
  const pagina = filtres.pagina ?? 0
  const tamany = 25
  const params: Record<string, string> = {
    numPagina: String(pagina),
    paginaTamanyo: String(tamany),
    ...(filtres.dataDesde ? { fechaDesde: filtres.dataDesde } : {}),
    ...(filtres.dataFins  ? { fechaHasta: filtres.dataFins }  : {}),
    ...(filtres.comunitat ? { region: filtres.comunitat }     : {}),
    ...(filtres.provincia ? { provincia: filtres.provincia }  : {}),
  }

  let resultats: Subvencio[] = []
  let total = 0

  try {
    if (filtres.estat === 'concessio') {
      const r = await fetchBDNS('concesiones', params)
      resultats = r.items; total = r.total
    } else if (filtres.estat === 'convocatoria') {
      const r = await fetchBDNS('convocatorias', params)
      resultats = r.items; total = r.total
    } else {
      const [conv, conc] = await Promise.all([
        fetchBDNS('convocatorias', params),
        fetchBDNS('concesiones', params),
      ])
      resultats = [...conv.items, ...conc.items]
      total = conv.total + conc.total
    }
  } catch {
    // Fallback a datos de demostración mientras se configura la API
    resultats = MOCK
    total = MOCK.length
  }

  // Filtros adicionales en memoria
  if (filtres.cerca) {
    const q = filtres.cerca.toLowerCase()
    resultats = resultats.filter(
      (s) => s.titol.toLowerCase().includes(q) ||
             s.organisme.toLowerCase().includes(q) ||
             (s.descripcio?.toLowerCase().includes(q) ?? false),
    )
    total = resultats.length
  }
  if (filtres.nivell) {
    resultats = resultats.filter((s) => s.nivell === filtres.nivell)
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

  const start = pagina * tamany
  return { total, pagina, tamany, resultats: resultats.slice(start, start + tamany) }
}

export async function getSubvencio(id: string): Promise<Subvencio | null> {
  try {
    const url = `${BDNS_BASE}/convocatoria;idConvocatoria=${id}`
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: 3600 },
    })
    if (!res.ok) throw new Error('not found')
    return mapRaw(await res.json(), 'convocatoria')
  } catch {
    return MOCK.find((s) => s.id === id) ?? null
  }
}

export async function getEstadistiques() {
  const all = MOCK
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
    totalConvocatories: all.filter((s) => s.estat === 'convocatoria').length,
    totalConcesssions:  all.filter((s) => s.estat === 'concessio').length,
    importTotal,
    importMig: withImport.length ? importTotal / withImport.length : 0,
    organismesMesActius: Object.entries(orgMap)
      .map(([nom, total]) => ({ nom, total }))
      .sort((a, b) => b.total - a.total).slice(0, 6),
    porNivell,
    porComunitat: Object.entries(comMap)
      .map(([comunitat, v]) => ({ comunitat, ...v }))
      .sort((a, b) => b.import - a.import),
  }
}
