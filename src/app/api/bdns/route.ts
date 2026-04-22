/**
 * API proxy route — evita CORS al llamar la BDNS desde el servidor.
 * GET /api/bdns?tipo=convocatorias|concesiones&pagina=0&cerca=...
 */
import { NextRequest, NextResponse } from 'next/server'
import { getSubvencions } from '@/lib/bdns'
import type { FiltresSubvencions, NivellAdmin, EstatSubvencio } from '@/lib/types'

export const revalidate = 3600

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const filtres: FiltresSubvencions = {
    cerca:  sp.get('cerca') ?? undefined,
    nivell: (sp.get('nivell') as NivellAdmin) ?? undefined,
    estat:  (sp.get('estat') as EstatSubvencio) ?? undefined,
    pagina: sp.get('pagina') ? Number(sp.get('pagina')) : 0,
    ordre:  (sp.get('ordre') as FiltresSubvencions['ordre']) ?? 'data_desc',
  }

  const data = await getSubvencions(filtres)
  return NextResponse.json(data)
}
