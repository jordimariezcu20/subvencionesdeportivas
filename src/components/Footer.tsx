import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-slate-200 bg-white mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg bg-brand-700 flex items-center justify-center text-base">🏅</div>
              <span className="font-bold text-brand-900">SubvDeportivas.com</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              Buscador de subvenciones y ayudas públicas del ámbito deportivo en España.
              Datos oficiales BDNS/IGAE.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Navegación</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              {[
                { href: '/',             label: 'Inicio' },
                { href: '/subvenciones', label: 'Todas las subvenciones deportivas' },
                { href: '/organismos',   label: 'Organismos convocantes' },
                { href: '/estadisticas', label: 'Estadísticas por CCAA' },
                { href: '/sobre',        label: 'Sobre el proyecto' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand-700 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Filtros rápidos</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              {[
                { href: '/subvenciones?nivell=estatal',    label: 'Subvenciones estatales' },
                { href: '/subvenciones?nivell=autonomic',  label: 'Subvenciones autonómicas' },
                { href: '/subvenciones?nivell=provincial', label: 'Subvenciones provinciales' },
                { href: '/subvenciones?nivell=local',      label: 'Subvenciones locales' },
                { href: '/subvenciones?estat=convocatoria',label: 'Convocatorias abiertas' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand-700 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Fuente de datos</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li>
                <a
                  href="https://www.infosubvenciones.es/bdnstrans/GE/es/index"
                  target="_blank" rel="noopener noreferrer"
                  className="hover:text-brand-700 transition-colors"
                >
                  BDNS – Base de Datos Nacional de Subvenciones ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.infosubvenciones.es/bdnstrans/GE/es/descargas"
                  target="_blank" rel="noopener noreferrer"
                  className="hover:text-brand-700 transition-colors"
                >
                  Documentación API IGAE ↗
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1">
                Política de Gasto 336 — Fomento del deporte
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {year} SubvDeportivas.com — Datos públicos BDNS/IGAE</p>
          <p>Actualizado: {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
        </div>
      </div>
    </footer>
  )
}
