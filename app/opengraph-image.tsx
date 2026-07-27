import { ImageResponse } from 'next/og'

export const alt = 'SpottedHQ — Local SEO & AI Visibility'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #0b1120 0%, #1a1a2e 55%, #2b2470 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 44 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: '#534AB7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 24,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6 }}>
              <div style={{ width: 8, height: 16, borderRadius: 3, background: '#EEEDFE' }} />
              <div style={{ width: 8, height: 28, borderRadius: 3, background: '#EEEDFE' }} />
              <div style={{ width: 8, height: 38, borderRadius: 3, background: '#ffffff' }} />
              <div style={{ width: 8, height: 24, borderRadius: 3, background: '#EEEDFE' }} />
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 44, fontWeight: 600 }}>
            <span style={{ color: '#ffffff' }}>Spotted</span>
            <span style={{ color: '#9b93f5' }}>HQ</span>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 62,
            fontWeight: 700,
            color: '#ffffff',
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          Local SEO &amp; AI Visibility, tracked weekly
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 30,
            color: '#b7b3e8',
            marginTop: 28,
            maxWidth: 880,
          }}
        >
          Google Maps rank, AI visibility, and citation health in one report.
        </div>
      </div>
    ),
    { ...size }
  )
}
