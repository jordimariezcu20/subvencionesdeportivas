import type { MetadataRoute } from 'next'

const BASE = 'https://subvencionesdeportivas.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE,                        lastModified: new Date(), changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/subvenciones`,       lastModified: new Date(), changeFrequency: 'hourly',  priority: 0.9 },
    { url: `${BASE}/estadisticas`,       lastModified: new Date(), changeFrequency: 'daily',   priority: 0.7 },
    { url: `${BASE}/sobre`,              lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
  ]
}
