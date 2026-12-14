import { ImageResponse } from 'next/og';
import { renderOgLayout } from '@/lib/og';
import { departments, departmentList } from '@/data/departments';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return departmentList.map((d) => ({ slug: d.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dept = departments[slug];

  return new ImageResponse(
    renderOgLayout({
      title: dept ? `${dept.title} Services` : 'AutenTech Department',
      subtext: dept ? dept.tagline : 'Enterprise Software & AI Engineering',
      badge: dept ? `AutenTech · ${dept.title}` : 'AutenTech Services',
    }),
    { ...size }
  );
}
