import type { MetadataRoute } from 'next';
import { siteConfig } from '@/content/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.descriptor,
    start_url: '/',
    display: 'standalone',
    background_color: '#050a14',
    theme_color: '#050a14',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
