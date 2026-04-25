import { ImageResponse } from 'next/og'
import { getSubvencio } from '@/lib/bdns'
import { extractId, formatImport } from '@/lib/utils'

export const runtime = 'edge'
export const alt = 'Subvención deportiva — SubvDeportivas.com'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OgImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const numBDNS = extractId(id)
  const s = await getSubvencio(numBDNS).catch(() => null)

  const title   = s?.titol    ?? 'Subvención deportiva'
  const org     = s?.organisme ?? 'BDNS · IGAE España'
  const importe = s?.import != null ? formatImport(s.import) : null

  // Truncate title so it fits
  const displayTitle = title.length > 110 ? title.slice(0, 107) + '…' : title

  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px', height: '630px',
          background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 60%, #2563eb 100%)',
          display: 'flex', flexDirection: 'column',
          padding: '64px 72px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Top badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
          <div style={{
            background: 'rgba(255,255,255,0.15)',
            borderRadius: '24px',
            padding: '6px 16px',
            fontSize: '15px',
            color: '#bfdbfe',
            fontWeight: 600,
            letterSpacing: '0.05em',
          }}>
            🏅 SubvDeportivas.com · BDNS España
          </div>
          {importe && (
            <div style={{
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '24px',
              padding: '6px 16px',
              fontSize: '15px',
              color: '#ffffff',
              fontWeight: 700,
            }}>
              💰 {importe}
            </div>
          )}
        </div>

        {/* Title */}
        <div style={{
          fontSize: displayTitle.length > 80 ? '36px' : '44px',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.25,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
        }}>
          {displayTitle}
        </div>

        {/* Bottom: organism + num BDNS */}
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginTop: '32px',
          borderTop: '1px solid rgba(255,255,255,0.2)',
          paddingTop: '24px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '13px', color: '#93c5fd', fontWeight: 500 }}>Organismo convocante</span>
            <span style={{ fontSize: '20px', color: '#e0f2fe', fontWeight: 600, maxWidth: '800px' }}>
              {org.length > 70 ? org.slice(0, 67) + '…' : org}
            </span>
          </div>
          {s?.numBDNS && (
            <span style={{ fontSize: '13px', color: '#93c5fd', fontWeight: 500 }}>
              BDNS #{s.numBDNS}
            </span>
          )}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
