import { ImageResponse } from 'next/og';

export const alt = 'Mohammed Shahnawaz, full-stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#0B0B0C',
          color: '#FAFAF8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#9A9A96' }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: '#4FD1B0' }} />
          Mohammed Shahnawaz · Full-stack developer
        </div>
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em', maxWidth: 1000 }}>
          Web apps, SaaS products and online stores, built properly.
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#9A9A96' }}>
          Next.js · React · Node.js · Python · Shopify · AI
        </div>
      </div>
    ),
    size,
  );
}
