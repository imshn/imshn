import { ImageResponse } from 'next/og';
import { featured } from '@/content/site';

export const alt = 'Case study by Mohammed Shahnawaz, full-stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

type Props = { params: Promise<{ slug: string }> | { slug: string } };

/** Per-project share card, so a link to /work/<slug> on WhatsApp, LinkedIn or X shows that project, not the generic site card. */
export default async function CaseStudyOgImage({ params }: Props) {
  const { slug } = await Promise.resolve(params);
  const p = featured.find((f) => f.slug === slug);
  const name = p?.name ?? 'Case study';
  const kind = (p?.kind ?? '').replace(', in progress', '');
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
          Case study · Mohammed Shahnawaz
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 1050 }}>
            {name}
          </div>
          {kind ? <div style={{ display: 'flex', fontSize: 40, color: '#4FD1B0' }}>{kind}</div> : null}
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#9A9A96' }}>imshn.vercel.app/work/{slug}</div>
      </div>
    ),
    size,
  );
}
