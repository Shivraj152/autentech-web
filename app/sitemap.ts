import { MetadataRoute } from 'next';
import { departmentList } from '@/data/departments';
import { getVisibleCaseStudies } from '@/data/caseStudies';

export default function sitemap(): MetadataRoute.Sitemap {
  const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === '1';
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://autentech.com';

  if (!isIndexable) {
    return [];
  }

  const routes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${siteUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  departmentList.forEach((dept) => {
    routes.push({
      url: `${siteUrl}/services/${dept.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  });

  getVisibleCaseStudies().forEach((cs) => {
    routes.push({
      url: `${siteUrl}/work/${cs.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  });

  return routes;
}
