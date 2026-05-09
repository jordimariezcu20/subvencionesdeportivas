import type { MetadataRoute } from 'next'
import { getSubvencions } from '@/lib/bdns'
import { subvencioUrl } from '@/lib/utils'

const BASE = 'https://subvencionesdeportivas.com'

export const revalidate = 1800

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const static_: MetadataRoute.Sitemap = [
    { url: BASE,                   lastModified: new Date(), changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/subvenciones`, lastModified: new Date(), changeFrequency: 'hourly',  priority: 0.9 },
    { url: `${BASE}/estadisticas`, lastModified: new Date(), changeFrequency: 'daily',   priority: 0.7 },
    { url: `${BASE}/sobre`,        lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ]

  // Fetch 6 pages × 50 = up to 300 recent grants
  let dynamic: MetadataRoute.Sitemap = []
  try {
    const pages = await Promise.all([
      getSubvencions({ ordre: 'data_desc', pagina: 0 }),
      getSubvencions({ ordre: 'data_desc', pagina: 1 }),
      getSubvencions({ ordre: 'data_desc', pagina: 2 }),
      getSubvencions({ ordre: 'data_desc', pagina: 3 }),
      getSubvencions({ ordre: 'data_desc', pagina: 4 }),
      getSubvencions({ ordre: 'data_desc', pagina: 5 }),
    ])
    const seen = new Set<string>()
    for (const { resultats } of pages) {
      for (const s of resultats) {
        if (seen.has(s.numBDNS)) continue
        if (s.titol === 'Sin título') continue   // skip untitled — bad for SEO
        seen.add(s.numBDNS)
        dynamic.push({
          url: `${BASE}${subvencioUrl(s.numBDNS, s.titol)}`,
          lastModified: s.dataPublicacio ? new Date(s.dataPublicacio) : new Date(),
          changeFrequency: 'weekly',
          priority: 0.6,
        })
      }
    }
  } catch {
    // skip dynamic entries if API fails
  }

  return [...static_, ...dynamic]
}
