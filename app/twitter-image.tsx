import { ImageResponse } from 'next/og';
import { renderOgLayout } from '@/lib/og';
import { TAGLINE, SITE_NAME } from '@/data/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = `${SITE_NAME} - ${TAGLINE}`;

export default async function Image() {
  return new ImageResponse(
    renderOgLayout({
      title: TAGLINE,
      subtext: 'Websites, apps, AI and cloud for growing businesses. Remote-first in India and worldwide.',
    }),
    { ...size }
  );
}
