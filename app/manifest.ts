import { MetadataRoute } from 'next';
import { copy } from '@/data/copy';
import { SITE_NAME, locale } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: copy.meta.description,
    id: '/',
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#05060a',
    theme_color: '#05060a',
    lang: locale,
    categories: ['business', 'productivity'],
    icons: [
      {
        src: '/pwa-icon/192',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/pwa-icon/512',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/pwa-icon/512-maskable',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'Book a call',
        url: '/book?source=shortcut',
        description: 'Book a free architecture consultation',
      },
      {
        name: 'About us',
        url: '/about?source=shortcut',
        description: 'Meet the team behind Lumavane',
      },
    ],
  };
}
