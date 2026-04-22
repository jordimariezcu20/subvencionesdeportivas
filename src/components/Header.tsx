import Link from 'next/link'

const NAV = [
  { href: '/subvenciones', label: 'Buscador' },
  { href: '/estadisticas', label: 'Estadísticas' },
  { href: '/sobre', label: 'Sobre el proyecto' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-lg select-none shadow-sm">
              🏅
            </div>
            <div className="hidden sm:block leading-none">
              <span className="text-base font-bold text-brand-900">SubvDeportivas</span>
              <span className="block text-[10px] font-medium text-slate-500 mt-0.5">
                BDNS · Toda España
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5" aria-label="Navegación principal">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <Link href="/subvenciones" className="btn-primary shrink-0">
            <span className="hidden sm:inline">Buscar subvenciones</span>
            <span className="sm:hidden">Buscar</span>
          </Link>
        </div>
      </div>
    </header>
  )
}
