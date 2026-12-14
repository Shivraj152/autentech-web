import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === '1';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autentech.com';

  if (!isIndexable) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/offline'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
