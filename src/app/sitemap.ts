import type { MetadataRoute } from 'next'
import { getSubvencions } from '@/lib/bdns'
import { subvencioUrl } from '@/lib/utils'

const BASE = 'https://subvencionesdeportivas.com'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const static_: MetadataRoute.Sitemap = [
    { url: BASE,                   lastModified: new Date(), changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/subvenciones`, lastModified: new Date(), changeFrequency: 'hourly',  priority: 0.9 },
    { url: `${BASE}/estadisticas`, lastModified: new Date(), changeFrequency: 'daily',   priority: 0.7 },
    { url: `${BASE}/sobre`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ]

  // Dynamic grant pages — fetch recent convocatorias
  let dynamic: MetadataRoute.Sitemap = []
  try {
    const { resultats } = await getSubvencions({ ordre: 'data_desc', pagina: 0 })
    dynamic = resultats.map((s) => ({
      url: `${BASE}${subvencioUrl(s.numBDNS, s.titol)}`,
      lastModified: s.dataPublicacio ? new Date(s.dataPublicacio) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }))
  } catch {
    // silently skip dynamic entries if API fails
  }

  return [...static_, ...dynamic]
}
