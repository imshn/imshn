import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B0B0C',
          color: '#FAFAF8',
          fontSize: 110,
          fontWeight: 700,
          letterSpacing: '-0.06em',
          fontFamily: 'sans-serif',
        }}
      >
        S
        <div style={{ width: 24, height: 24, borderRadius: 999, background: '#4FD1B0', marginLeft: 4, marginTop: 54 }} />
      </div>
    ),
    size,
  );
}
