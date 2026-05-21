import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEstadistiques, getSubvenciosByOrganisme } from '@/lib/bdns'
import { slugify, organismeUrl, formatImport } from '@/lib/utils'
import SubvencioCard from '@/components/SubvencioCard'
import { BASE_URL, SITE_NAME } from '../../layout'

export const revalidate = 1800

type Props = { params: Promise<{ slug: string }> }

async function findOrganisme(slug: string) {
  const stats = await getEstadistiques()
  return stats.organismesMesActius.find((o) => slugify(o.nom) === slug) ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const org = await findOrganisme(slug)
  if (!org) return { title: 'Organismo no encontrado' }

  const url = `${BASE_URL}${organismeUrl(org.nom)}`
  const desc = `Subvenciones y ayudas deportivas concedidas por ${org.nom}. ${org.total} registros en la Base de Datos Nacional de Subvenciones (BDNS/IGAE). Política de Gasto 336 — Fomento del deporte.`

  return {
    title: `Subvenciones deportivas de ${org.nom}`,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: `Subvenciones deportivas de ${org.nom} · ${SITE_NAME}`,
      description: desc,
      url,
      images: [{ url: `${BASE_URL}/og.png`, width: 1200, height: 630 }],
    },
  }
}

export default async function OrganismePage({ params }: Props) {
  const { slug } = await params
  const org = await findOrganisme(slug)
  if (!org) notFound()

  const { resultats, total } = await getSubvenciosByOrganisme(org.nom)

  const importTotal = resultats.reduce((acc, s) => acc + (s.import ?? 0), 0)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'GovernmentOrganization',
      name: org.nom,
      url: `${BASE_URL}${organismeUrl(org.nom)}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio',      item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Organismos',  item: `${BASE_URL}/organismos` },
        { '@type': 'ListItem', position: 3, name: org.nom,       item: `${BASE_URL}${organismeUrl(org.nom)}` },
      ],
    },
  ]

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-700 transition-colors">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link href="/organismos" className="hover:text-brand-700 transition-colors">Organismos</Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700 truncate max-w-xs">{org.nom}</span>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700 mb-4 border border-brand-200">
          🏛️ Organismo público
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{org.nom}</h1>
        <p className="text-slate-500">
          Subvenciones deportivas en la BDNS · Política de Gasto 336
        </p>
      </div>

      {/* Stats rápidas */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
        <div className="card p-5">
          <p className="text-xs text-slate-500 mb-1">Subvenciones registradas</p>
          <p className="text-2xl font-bold text-slate-900">{org.total}</p>
        </div>
        <div className="card p-5">
          <p className="text-xs text-slate-500 mb-1">Mostradas aquí</p>
          <p className="text-2xl font-bold text-slate-900">{total}</p>
        </div>
        {importTotal > 0 && (
          <div className="card p-5 sm:col-span-1 col-span-2">
            <p className="text-xs text-slate-500 mb-1">Importe total (muestra)</p>
            <p className="text-2xl font-bold text-brand-700">{formatImport(importTotal)}</p>
          </div>
        )}
      </div>

      {/* Listado */}
      {resultats.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-semibold text-slate-900 mb-1">Sin resultados recientes</p>
          <p className="text-sm text-slate-500">
            No se han encontrado subvenciones recientes de este organismo.
          </p>
          <Link
            href={`/subvenciones?cerca=${encodeURIComponent(org.nom)}`}
            className="btn-secondary mt-4 inline-flex"
          >
            Buscar en el buscador →
          </Link>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Últimas subvenciones deportivas
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {resultats.map((s) => (
              <SubvencioCard key={s.id} subvencio={s} />
            ))}
          </div>
        </>
      )}

      {/* CTAs */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href={`/subvenciones?cerca=${encodeURIComponent(org.nom)}`}
          className="btn-primary"
        >
          Ver todas en el buscador →
        </Link>
        <Link href="/organismos" className="btn-secondary">
          ← Todos los organismos
        </Link>
      </div>
    </div>
  )
}
