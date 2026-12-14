import type { MetadataRoute } from 'next';
import { getAllPostSummaries } from '@/lib/blog-posts';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

const DIRECTORY_PAGE_SIZE = 100;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const allPosts = getAllPostSummaries();
  const totalDirectoryPages = Math.max(
    1,
    Math.ceil(allPosts.length / DIRECTORY_PAGE_SIZE)
  );

  const latestPostDate = allPosts.reduce((latest, post) => {
    const postDate = new Date(post.updatedAt);
    return postDate > latest ? postDate : latest;
  }, new Date('2026-12-14'));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: latestPostDate,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestPostDate,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/directory`,
      lastModified: latestPostDate,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sectors`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/market-rates`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/enquiry`,
      lastModified: latestPostDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: latestPostDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const directoryRoutes: MetadataRoute.Sitemap = Array.from(
    { length: totalDirectoryPages },
    (_, idx) => ({
      url: `${baseUrl}/directory/${idx + 1}`,
      lastModified: latestPostDate,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })
  );

  const blogRoutes: MetadataRoute.Sitemap = allPosts.map((post) =>
    post.isProgrammatic
      ? {
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(post.updatedAt),
          changeFrequency: 'weekly',
          priority: 0.8,
        }
      : {
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: new Date(post.updatedAt),
          changeFrequency: 'weekly',
          priority: 0.9,
          images: [`${baseUrl}${post.heroImage}`],
        }
  );

  return [...staticRoutes, ...directoryRoutes, ...blogRoutes];
}
