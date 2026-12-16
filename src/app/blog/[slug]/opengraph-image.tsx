import { ImageResponse } from 'next/og';
import { getPost, posts } from '@/content/posts';

export const alt = 'Guide by Mohammed Shahnawaz, freelance full-stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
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
          Guide · imshn.vercel.app
        </div>
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', maxWidth: 1050 }}>
          {post?.title ?? 'Guides for founders and businesses'}
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#9A9A96' }}>Mohammed Shahnawaz · Freelance full-stack developer</div>
      </div>
    ),
    size,
  );
}
