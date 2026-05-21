'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const NAV = [
  { href: '/',             label: 'Inicio' },
  { href: '/subvenciones', label: 'Subvenciones' },
  { href: '/organismos',   label: 'Organismos' },
  { href: '/estadisticas', label: 'Estadísticas' },
  { href: '/sobre',        label: 'Sobre' },
]

export default function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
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

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-0.5" aria-label="Navegación principal">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors
                  ${pathname === n.href
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/subvenciones" className="btn-primary shrink-0 hidden sm:inline-flex">
              Buscar subvenciones
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {open
                ? <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                : <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                ${pathname === n.href
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-brand-700'}`}
            >
              {n.label}
            </Link>
          ))}
          <div className="pt-2 pb-1">
            <Link
              href="/subvenciones"
              onClick={() => setOpen(false)}
              className="btn-primary w-full justify-center"
            >
              Buscar subvenciones
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
