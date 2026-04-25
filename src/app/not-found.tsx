import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-700 mb-4">404</p>
      <h1 className="text-2xl font-bold text-slate-900 mb-3">Página no encontrada</h1>
      <p className="text-slate-500 mb-8 leading-relaxed">
        La subvención o página que buscas no existe o ha sido eliminada de la BDNS.
        Puede que el número de convocatoria haya cambiado.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/subvenciones" className="btn-primary">
          Buscar subvenciones
        </Link>
        <Link href="/" className="btn-secondary">
          Volver al inicio
        </Link>
      </div>
    </div>
  )
}
