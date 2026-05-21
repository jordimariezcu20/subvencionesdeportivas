import type { NivellAdmin, EstatSubvencio } from './types'

export function formatImport(importe: number | null): string {
  if (importe === null) return 'No especificado'
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(importe)
}

export function formatData(data: string | null): string {
  if (!data) return '—'
  try {
    const d = new Date(data)
    return d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })
  } catch {
    return data
  }
}

export function labelNivell(nivell: NivellAdmin): string {
  const map: Record<NivellAdmin, string> = {
    estatal: 'Estatal',
    autonomic: 'Autonómica',
    provincial: 'Provincial',
    local: 'Local',
  }
  return map[nivell]
}

export function colorNivell(nivell: NivellAdmin): string {
  const map: Record<NivellAdmin, string> = {
    estatal: 'bg-blue-700 text-white',
    autonomic: 'bg-blue-500 text-white',
    provincial: 'bg-sky-500 text-white',
    local: 'bg-cyan-500 text-white',
  }
  return map[nivell]
}

export function labelEstat(estat: EstatSubvencio): string {
  return estat === 'convocatoria' ? 'Convocatoria' : 'Concesión'
}

export function colorEstat(estat: EstatSubvencio): string {
  return estat === 'convocatoria'
    ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
    : 'bg-slate-100 text-slate-600 border border-slate-200'
}

/**
 * Converts a grant title into a URL-safe slug.
 * e.g. "Ayudas para Clubes Deportivos 2026" → "ayudas-para-clubes-deportivos-2026"
 */
export function slugify(text: string): string {
  const raw = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')         // strip accent marks
    .replace(/[^a-z0-9\s-]/g, '')           // remove non-alphanumeric
    .trim()
    .replace(/\s+/g, '-')                    // spaces → hyphens
    .replace(/-+/g, '-')                     // collapse multiple hyphens

  if (raw.length <= 80) return raw

  // Trim at last complete word boundary before 80 chars
  const cut = raw.slice(0, 80)
  const lastDash = cut.lastIndexOf('-')
  return lastDash > 20 ? cut.slice(0, lastDash) : cut
}

/**
 * Builds the internal URL for a grant page.
 * Format: /subvenciones/[numBDNS]-[slug]
 * e.g. /subvenciones/900849-club-deportivo-cuarte-futbol-base
 */
export function subvencioUrl(id: string, titol?: string): string {
  if (!titol) return `/subvenciones/${id}`
  const slug = slugify(titol)
  return slug ? `/subvenciones/${id}-${slug}` : `/subvenciones/${id}`
}

/**
 * Extracts the numeric BDNS ID from a slug-based route param.
 * "900849-club-deportivo-cuarte" → "900849"
 * "900849" → "900849"
 */
export function extractId(param: string): string {
  const match = /^(\d+)/.exec(param)
  return match ? match[1] : param
}

export function bdnsUrl(numBDNS: string): string {
  return `https://www.infosubvenciones.es/bdnstrans/GE/es/convocatoria;idConvocatoria=${numBDNS}`
}

/**
 * Builds the internal URL for an organism page.
 * Format: /organismos/[slug]
 * e.g. /organismos/consejo-superior-de-deportes
 */
export function organismeUrl(nom: string): string {
  return `/organismos/${slugify(nom)}`
}
