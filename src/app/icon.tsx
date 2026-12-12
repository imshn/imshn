import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

// Square mark for Google results, browser tabs and home screens.
export default function Icon() {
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
          fontSize: 300,
          fontWeight: 700,
          letterSpacing: '-0.06em',
          fontFamily: 'sans-serif',
        }}
      >
        S
        <div style={{ width: 64, height: 64, borderRadius: 999, background: '#4FD1B0', marginLeft: 10, marginTop: 150 }} />
      </div>
    ),
    size,
  );
}
