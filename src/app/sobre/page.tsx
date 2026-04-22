import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Sobre el proyecto',
  description: 'Información sobre SubvDeportivas.com, buscador de subvenciones deportivas en España basado en datos oficiales de la BDNS (IGAE).',
}

export default function SobrePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">Sobre el proyecto</h1>
      <p className="text-slate-500 mb-10">Transparencia en la financiación pública del deporte español</p>

      <div className="space-y-8 text-slate-600 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">¿Qué es SubvDeportivas.com?</h2>
          <p>
            SubvDeportivas.com es un buscador especializado en subvenciones y ayudas públicas del
            ámbito deportivo en España. Nuestro objetivo es centralizar y hacer accesible toda
            la información sobre financiación pública para clubes, federaciones y entidades deportivas,
            independientemente del nivel administrativo que la conceda.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Fuente de datos</h2>
          <p className="mb-4">
            Todos los datos provienen de la{' '}
            <a href="https://www.pap.hacienda.gob.es/bdnstrans/GE/es/index" target="_blank" rel="noopener noreferrer" className="text-brand-700 font-medium hover:underline">
              Base de Datos Nacional de Subvenciones (BDNS)
            </a>{' '}
            gestionada por la Intervención General de la Administración del Estado (IGAE).
          </p>
          <p className="mb-4">
            La <strong>Ley 38/2003, de 17 de noviembre, General de Subvenciones</strong> obliga a todas
            las administraciones públicas a publicar en la BDNS sus convocatorias y concesiones, lo que incluye:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Administración General del Estado (Consejo Superior de Deportes)</li>
            <li>Comunidades Autónomas (Direcciones Generales de Deporte)</li>
            <li>Diputaciones provinciales y Consells Insulars</li>
            <li>Ayuntamientos e institutos municipales de deportes</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Filtrado por deporte</h2>
          <p>
            Aplicamos el código de{' '}
            <strong>Política de Gasto 336 — «Fomento y apoyo del deporte»</strong>,
            que es la clasificación funcional utilizada en los presupuestos públicos españoles
            para identificar subvenciones de ámbito deportivo. Este código es transversal a
            todas las administraciones.
          </p>
          <div className="mt-4 rounded-lg border border-brand-100 bg-brand-50 p-4 text-sm text-brand-800">
            <strong>Dato técnico:</strong> El código 336 pertenece al grupo funcional 33 (Cultura)
            y es la referencia estándar para toda la financiación pública deportiva, desde
            el CSD hasta el ayuntamiento más pequeño.
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Inspiración</h2>
          <p>
            Este proyecto está inspirado en portales de transparencia como{' '}
            <a href="https://www.subvencions.cat" target="_blank" rel="noopener noreferrer" className="text-brand-700 font-medium hover:underline">
              subvencions.cat
            </a>
            , con el objetivo de ofrecer una herramienta equivalente especializada
            exclusivamente en el sector deportivo y con cobertura nacional.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-3">Tecnología</h2>
          <ul className="space-y-1">
            {[
              ['Next.js 15',       'Framework web con App Router y SSR/ISR'],
              ['Vercel',           'Despliegue y analytics'],
              ['Tailwind CSS',     'Diseño responsive mobile-first'],
              ['BDNS API (IGAE)',  'Fuente de datos oficial'],
            ].map(([tech, desc]) => (
              <li key={tech} className="flex items-start gap-2">
                <span className="font-semibold text-slate-800 shrink-0">{tech}:</span>
                <span>{desc}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/subvenciones" className="btn-primary">Ir al buscador</Link>
        <a
          href="https://www.pap.hacienda.gob.es/bdnstrans/GE/es/index"
          target="_blank" rel="noopener noreferrer"
          className="btn-secondary"
        >
          BDNS oficial ↗
        </a>
      </div>
    </div>
  )
}
