import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSubvencio, getSubvencions, getConcesionsByConvocatoria } from '@/lib/bdns'
import { formatImport, formatData, labelNivell, colorNivell, labelEstat, colorEstat, bdnsUrl, subvencioUrl, extractId, organismeUrl } from '@/lib/utils'
import NivellBadge from '@/components/NivellBadge'
import SubvencioCard from '@/components/SubvencioCard'
import { BASE_URL, SITE_NAME } from '../../layout'

export const revalidate = 1800

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const numBDNS = extractId(id)
  const s = await getSubvencio(numBDNS)
  if (!s) return { title: 'Subvención no encontrada' }
  const isTitled = s.titol !== 'Sin título'
  const desc = s.descripcio
    ?? `Subvención deportiva de ${s.organisme}${s.import ? `. Importe: ${formatImport(s.import)}` : ''}. Publicada en la BDNS (núm. ${s.numBDNS}).`
  const canonical = `${BASE_URL}${subvencioUrl(s.numBDNS, s.titol)}`
  return {
    title: s.titol,
    description: desc,
    robots: isTitled ? { index: true, follow: true } : { index: false, follow: false },
    alternates: isTitled ? { canonical } : {},
    openGraph: {
      title: `${s.titol} · ${SITE_NAME}`,
      description: desc,
      type: 'article',
      url: canonical,
      images: [{ url: `${BASE_URL}/og.png`, width: 1200, height: 630 }],
    },
  }
}

export default async function SubvencioPage({ params }: Props) {
  const { id } = await params
  const numBDNS = extractId(id)
  const [s, relacionades, concesions] = await Promise.all([
    getSubvencio(numBDNS),
    getSubvencions({ ordre: 'data_desc' }),
    getConcesionsByConvocatoria(numBDNS),
  ])
  if (!s) notFound()

  const altres = relacionades.resultats
    .filter((r) => r.id !== numBDNS && r.nivell === s.nivell)
    .slice(0, 3)

  const pageUrl = `${BASE_URL}${subvencioUrl(s.numBDNS, s.titol)}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'GovernmentService',
      name: s.titol,
      description: s.descripcio ?? undefined,
      url: pageUrl,
      provider: { '@type': 'GovernmentOrganization', name: s.organisme },
      areaServed: { '@type': 'Country', name: 'España' },
      inLanguage: 'es',
      ...(s.import ? { offers: { '@type': 'Offer', price: s.import, priceCurrency: 'EUR' } } : {}),
      ...(s.dataPublicacio ? { datePublished: s.dataPublicacio } : {}),
      ...(s.dataFi ? { expires: s.dataFi } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio',        item: BASE_URL },
        { '@type': 'ListItem', position: 2, name: 'Subvenciones',  item: `${BASE_URL}/subvenciones` },
        { '@type': 'ListItem', position: 3, name: s.titol,         item: pageUrl },
      ],
    },
  ]

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-700 transition-colors">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link href="/subvenciones" className="hover:text-brand-700 transition-colors">Subvenciones</Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700 truncate max-w-xs">{s.numBDNS}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contenido principal */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <NivellBadge nivell={s.nivell} size="md" />
              <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-sm font-medium ${colorEstat(s.estat)}`}>
                {labelEstat(s.estat)}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 leading-tight">{s.titol}</h1>
            <Link href={organismeUrl(s.organisme)} className="text-lg text-slate-500 hover:text-brand-700 transition-colors">
              {s.organisme}
            </Link>
          </div>

          {s.descripcio && (
            <div className="card p-6">
              <h2 className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wide">Descripción</h2>
              <p className="text-slate-600 leading-relaxed">{s.descripcio}</p>
            </div>
          )}

          {s.tipusBeneficiari.length > 0 && (
            <div className="card p-6">
              <h2 className="text-xs font-semibold text-slate-900 mb-3 uppercase tracking-wide">Beneficiarios</h2>
              <div className="flex flex-wrap gap-2">
                {s.tipusBeneficiari.map((t) => (
                  <span key={t} className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 border border-brand-100">{t}</span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {s.url && (
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Ver convocatoria oficial ↗
              </a>
            )}
            <a href={bdnsUrl(s.numBDNS)} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Ver en la BDNS ↗
            </a>
          </div>
        </div>

        {/* Sidebar datos clave */}
        <aside className="space-y-4">
          <div className="card p-5 space-y-4">
            <h2 className="text-xs font-semibold text-slate-900 uppercase tracking-wide">Datos clave</h2>
            <div className="space-y-3 divide-y divide-slate-100">
              <div className="pt-0">
                <p className="text-xs text-slate-500 mb-0.5">Importe</p>
                <p className="text-xl font-bold text-brand-700">{formatImport(s.import)}</p>
              </div>
              <div className="pt-3">
                <p className="text-xs text-slate-500 mb-0.5">Publicación</p>
                <p className="text-sm font-medium text-slate-900">{formatData(s.dataPublicacio)}</p>
              </div>
              {s.dataFi && (
                <div className="pt-3">
                  <p className="text-xs text-slate-500 mb-0.5">Fecha límite</p>
                  <p className="text-sm font-medium text-slate-900">{formatData(s.dataFi)}</p>
                </div>
              )}
              <div className="pt-3">
                <p className="text-xs text-slate-500 mb-1">Ámbito territorial</p>
                <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${colorNivell(s.nivell)}`}>
                  {labelNivell(s.nivell)}
                </span>
              </div>
              {(s.comunitat || s.provincia) && (
                <div className="pt-3">
                  <p className="text-xs text-slate-500 mb-0.5">Localización</p>
                  <p className="text-sm font-medium text-slate-900">
                    {[s.provincia, s.comunitat].filter(Boolean).join(', ')}
                  </p>
                </div>
              )}
              <div className="pt-3">
                <p className="text-xs text-slate-500 mb-0.5">Núm. BDNS</p>
                <p className="font-mono text-sm text-slate-700">{s.numBDNS}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-brand-100 bg-brand-50 p-4">
            <p className="text-xs font-semibold text-brand-800 mb-1">Política de Gasto</p>
            <p className="text-2xl font-bold text-brand-700">336</p>
            <p className="text-xs text-brand-600 mt-0.5">Fomento y apoyo del deporte</p>
          </div>
        </aside>
      </div>

      {concesions.total > 0 && (
        <section className="mt-12" aria-label="Entidades que recibieron esta subvención">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Beneficiarios</h2>
              <p className="text-sm text-slate-500 mt-0.5">
                {concesions.total} entidad{concesions.total !== 1 ? 'es' : ''} recibieron esta subvención
              </p>
            </div>
            {concesions.total > 50 && (
              <span className="text-xs text-slate-400">Mostrando 50 de {concesions.total}</span>
            )}
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th scope="col" className="text-left px-4 py-3 font-semibold text-slate-700">Beneficiario</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold text-slate-700 hidden sm:table-cell">NIF</th>
                  <th scope="col" className="text-right px-4 py-3 font-semibold text-slate-700">Importe</th>
                  <th scope="col" className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Fecha</th>
                  <th scope="col" className="px-4 py-3 hidden lg:table-cell" aria-label="Fuente" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {concesions.items.map((b) => (
                  <tr key={b.codConcesion} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-medium text-slate-900">{b.nom}</td>
                    <td className="px-4 py-3 text-slate-500 font-mono text-xs hidden sm:table-cell">{b.nif ?? '—'}</td>
                    <td className="px-4 py-3 text-right font-semibold text-brand-700 whitespace-nowrap">
                      {b.importe != null ? formatImport(b.importe) : '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-500 hidden md:table-cell">
                      {b.fechaConcesion ? formatData(b.fechaConcesion) : '—'}
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      {b.urlBR && (
                        <a href={b.urlBR} target="_blank" rel="noopener noreferrer"
                          className="text-xs text-brand-600 hover:text-brand-800 hover:underline">
                          Fuente ↗
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {altres.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Subvenciones similares</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {altres.map((r) => <SubvencioCard key={r.id} subvencio={r} />)}
          </div>
        </section>
      )}
    </div>
  )
}
