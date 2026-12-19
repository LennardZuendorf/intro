import { ImageResponse } from 'next/og';
import { site } from '@/content/home';

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Mono palette: neutral page, 2px border, hard shadow. */
export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAFAF9',
        backgroundImage:
          'linear-gradient(#E2E2DF 1px, transparent 1px), linear-gradient(90deg, #E2E2DF 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          padding: '64px 80px',
          backgroundColor: '#FFFFFF',
          border: '4px solid #171717',
          borderRadius: 20,
          boxShadow: '12px 12px 0 #171717',
          color: '#171717'
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 36, color: '#5E5E5E' }}>Fullstack Product Manager who builds</div>
        <div style={{ fontSize: 24, fontFamily: 'monospace', color: '#5E5E5E' }}>zuendorf.me</div>
      </div>
    </div>,
    { ...size }
  );
}
