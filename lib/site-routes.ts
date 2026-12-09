import { BLOG_POSTS } from '@/lib/blog-posts';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';

export type RouteCategory = 'SEO Blog' | 'Core Page' | 'SEO Feed';

export interface SiteRouteEntry {
  id: string;
  title: string;
  slug: string;
  fullUrl: string;
  category: RouteCategory;
  status: 'Live';
  indexed: boolean;
  primaryKeyword?: string;
  relatedKeywords?: string[];
  metaDescription: string;
  updatedAt: string;
}

export function getLiveSiteRoutes(): SiteRouteEntry[] {
  const latestPostUpdate = BLOG_POSTS.reduce((latest, post) => {
    return post.updatedAt > latest ? post.updatedAt : latest;
  }, '2026-12-07');

  const corePages: SiteRouteEntry[] = [
    {
      id: 'core-home',
      title: 'Noida Estate Journal – Noida Real Estate Guides & Rates',
      slug: '/',
      fullUrl: getCanonicalUrl('/'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida real estate',
      metaDescription: SITE_CONFIG.description,
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-blog',
      title: 'Noida Real Estate Guides & Property Blog',
      slug: '/blog',
      fullUrl: getCanonicalUrl('/blog'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida real estate blog',
      metaDescription:
        'Browse verified Noida real estate SEO guides covering Sector 150 luxury flats, Greater Noida West 3 BHK resale, YEIDA plots near Jewar Airport, and UP RERA checks.',
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-sectors',
      title: 'Noida Real Estate Sectors & Micro-Markets Guide',
      slug: '/sectors',
      fullUrl: getCanonicalUrl('/sectors'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'best sectors in Noida to buy property',
      metaDescription:
        'Compare top Noida real estate sectors including Sector 150, Sector 128, Greater Noida West, YEIDA Sector 18 & 20, and Sector 62 with metro access and 2026 rates.',
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-market-rates',
      title: 'Noida Property Rates 2026: Sector-Wise Price Matrix',
      slug: '/market-rates',
      fullUrl: getCanonicalUrl('/market-rates'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida property rates 2026',
      metaDescription:
        'Check updated Q4 2026 Noida property rates per sq.ft and per sq.m across Noida Expressway, Greater Noida West, YEIDA plots, and Sector 62/142 offices.',
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-enquiry',
      title: 'Noida Property Buyer Enquiry & RERA Verification Desk',
      slug: '/enquiry',
      fullUrl: getCanonicalUrl('/enquiry'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida property buyer enquiry',
      metaDescription:
        'Submit a Noida property buyer enquiry for RERA-checked luxury flats, ready-to-move 3 BHK homes, YEIDA plots, or commercial offices with zero brokerage.',
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-about',
      title: 'About Noida Estate Journal & Editorial Standards',
      slug: '/about',
      fullUrl: getCanonicalUrl('/about'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida Estate Journal',
      metaDescription:
        'Learn how Noida Estate Journal verifies Noida property rates, UP RERA records, Noida Authority registry status, and publishes structured SEO buyer guides.',
      updatedAt: latestPostUpdate,
    },
  ];

  const blogEntries: SiteRouteEntry[] = BLOG_POSTS.map((post) => ({
    id: `blog-${post.slug}`,
    title: post.metaTitle,
    slug: `/blog/${post.slug}`,
    fullUrl: getCanonicalUrl(`/blog/${post.slug}`),
    category: 'SEO Blog',
    status: 'Live',
    indexed: true,
    primaryKeyword: post.primaryKeyword,
    relatedKeywords: post.relatedKeywords,
    metaDescription: post.metaDescription,
    updatedAt: post.updatedAt,
  }));

  const seoFeeds: SiteRouteEntry[] = [
    {
      id: 'seo-sitemap',
      title: 'Dynamic XML Sitemap',
      slug: '/sitemap.xml',
      fullUrl: getCanonicalUrl('/sitemap.xml'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription:
        'Auto-updating XML sitemap registering all core pages, blog slugs, and hero images.',
      updatedAt: latestPostUpdate,
    },
    {
      id: 'seo-robots',
      title: 'Crawler Directives (robots.txt)',
      slug: '/robots.txt',
      fullUrl: getCanonicalUrl('/robots.txt'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription: `User-Agent: * · Allow: / · Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
      updatedAt: latestPostUpdate,
    },
    {
      id: 'seo-manifest',
      title: 'Web App Manifest (Site Name & Icons)',
      slug: '/manifest.webmanifest',
      fullUrl: getCanonicalUrl('/manifest.webmanifest'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription: `Declares "${SITE_CONFIG.name}" as site name and registers 192×192 PNG brand favicon for Google Search and mobile devices.`,
      updatedAt: latestPostUpdate,
    },
  ];

  return [...blogEntries, ...corePages, ...seoFeeds];
}
