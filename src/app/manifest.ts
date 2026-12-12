import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Mohammed Shahnawaz, freelance full-stack developer',
    short_name: 'Shahnawaz',
    description: 'Web apps, SaaS products, Shopify stores, AI features and mobile apps, built properly.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAFAF8',
    theme_color: '#0B0B0C',
    icons: [
      { src: '/icon', sizes: '512x512', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  };
}
