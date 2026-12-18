import { getAllPostSummaries } from '@/lib/blog-posts';
import { ensureBrandInDescription, ensureBrandInTitle } from '@/lib/seo';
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

let cachedRoutes: SiteRouteEntry[] | null = null;

export function getLiveSiteRoutes(): SiteRouteEntry[] {
  if (cachedRoutes) return cachedRoutes;

  const allPosts = getAllPostSummaries();
  const latestPostUpdate = allPosts.reduce((latest, post) => {
    return post.updatedAt > latest ? post.updatedAt : latest;
  }, '2026-12-11');

  const corePages: SiteRouteEntry[] = [
    {
      id: 'core-home',
      title: 'Noida Estate Journal – Noida Real Estate Guides & Rates',
      slug: '/',
      fullUrl: getCanonicalUrl('/'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida real estate · Noida Estate Journal',
      metaDescription: ensureBrandInDescription(SITE_CONFIG.description),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-blog',
      title: ensureBrandInTitle(
        '22,500+ Noida Real Estate Guides & Informational Reports'
      ),
      slug: '/blog',
      fullUrl: getCanonicalUrl('/blog'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida real estate blog',
      metaDescription: ensureBrandInDescription(
        'Browse 22,510 verified Noida real estate SEO & informational guides on Noida Estate Journal across 150 Noida, Greater Noida & YEIDA sectors, 2026 rates & RERA.'
      ),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-directory',
      title: ensureBrandInTitle(
        'HTML Guide Directory: 22,500+ Noida Real Estate SEO Articles'
      ),
      slug: '/directory',
      fullUrl: getCanonicalUrl('/directory'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida real estate directory',
      metaDescription: ensureBrandInDescription(
        'Browse the complete crawlable HTML index of 22,510 Noida real estate informational, legal, RERA, and sector guides on Noida Estate Journal.'
      ),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-sectors',
      title: ensureBrandInTitle(
        'Noida Real Estate Sectors & Micro-Markets Guide'
      ),
      slug: '/sectors',
      fullUrl: getCanonicalUrl('/sectors'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'best sectors in Noida to buy property',
      metaDescription: ensureBrandInDescription(
        'Compare top Noida sectors on Noida Estate Journal—Sector 150, Sector 128, Greater Noida West, YEIDA Sector 18 & 20, and Sector 62 with metro access and 2026 rates.'
      ),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-market-rates',
      title: ensureBrandInTitle(
        'Noida Property Rates 2026: Sector-Wise Price Matrix'
      ),
      slug: '/market-rates',
      fullUrl: getCanonicalUrl('/market-rates'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida property rates 2026',
      metaDescription: ensureBrandInDescription(
        'Check updated Q4 2026 Noida property rates per sq.ft and sq.m across Noida Expressway, Greater Noida West, YEIDA plots & offices on Noida Estate Journal.'
      ),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-enquiry',
      title: ensureBrandInTitle(
        'Noida Property Buyer Enquiry & RERA Verification Desk'
      ),
      slug: '/enquiry',
      fullUrl: getCanonicalUrl('/enquiry'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida property buyer enquiry',
      metaDescription: ensureBrandInDescription(
        'Submit a Noida property buyer enquiry on Noida Estate Journal for RERA-checked luxury flats, ready 3 BHK homes, YEIDA plots, or offices with zero brokerage.'
      ),
      updatedAt: latestPostUpdate,
    },
    {
      id: 'core-about',
      title: ensureBrandInTitle(
        'About Noida Estate Journal & Editorial Standards'
      ),
      slug: '/about',
      fullUrl: getCanonicalUrl('/about'),
      category: 'Core Page',
      status: 'Live',
      indexed: true,
      primaryKeyword: 'Noida Estate Journal',
      metaDescription: ensureBrandInDescription(
        'Learn how Noida Estate Journal verifies Noida property rates, UP RERA records, Noida Authority registry status, and publishes structured SEO buyer guides.'
      ),
      updatedAt: latestPostUpdate,
    },
  ];

  const blogEntries: SiteRouteEntry[] = allPosts.map((post) => ({
    id: `blog-${post.slug}`,
    title: ensureBrandInTitle(post.metaTitle),
    slug: `/blog/${post.slug}`,
    fullUrl: getCanonicalUrl(`/blog/${post.slug}`),
    category: 'SEO Blog',
    status: 'Live',
    indexed: true,
    primaryKeyword: post.primaryKeyword,
    relatedKeywords: post.relatedKeywords,
    metaDescription: ensureBrandInDescription(post.metaDescription),
    updatedAt: post.updatedAt,
  }));

  const seoFeeds: SiteRouteEntry[] = [
    {
      id: 'seo-sitemap',
      title: 'Dynamic XML Sitemap | Noida Estate Journal',
      slug: '/sitemap.xml',
      fullUrl: getCanonicalUrl('/sitemap.xml'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription: `Auto-updating XML sitemap on Noida Estate Journal registering all ${allPosts.length + corePages.length + Math.ceil(allPosts.length / 100)} live URLs including ${Math.ceil(allPosts.length / 100)} crawl directory hubs and ${allPosts.length.toLocaleString('en-IN')} SEO guides.`,
      updatedAt: latestPostUpdate,
    },
    {
      id: 'seo-robots',
      title: 'Crawler Directives (robots.txt) | Noida Estate Journal',
      slug: '/robots.txt',
      fullUrl: getCanonicalUrl('/robots.txt'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription: `User-Agent: * · Allow: / · Sitemap: ${SITE_CONFIG.url}/sitemap.xml — Noida Estate Journal.`,
      updatedAt: latestPostUpdate,
    },
    {
      id: 'seo-manifest',
      title: 'Web App Manifest (Site Name & Icons) | Noida Estate Journal',
      slug: '/manifest.webmanifest',
      fullUrl: getCanonicalUrl('/manifest.webmanifest'),
      category: 'SEO Feed',
      status: 'Live',
      indexed: true,
      metaDescription: `Declares "${SITE_CONFIG.name}" as site name and registers 192×192 PNG brand favicon for Google Search and mobile devices.`,
      updatedAt: latestPostUpdate,
    },
  ];

  cachedRoutes = [...blogEntries, ...corePages, ...seoFeeds];
  return cachedRoutes;
}

export function filterLiveSiteRoutes(params: {
  category?: string;
  search?: string;
}): SiteRouteEntry[] {
  const routes = getLiveSiteRoutes();
  const category = params.category || 'All';
  const q = (params.search || '').trim().toLowerCase();

  return routes.filter((route) => {
    if (category !== 'All' && route.category !== category) {
      return false;
    }
    if (!q) return true;
    return (
      route.title.toLowerCase().includes(q) ||
      route.slug.toLowerCase().includes(q) ||
      route.fullUrl.toLowerCase().includes(q) ||
      (route.primaryKeyword?.toLowerCase().includes(q) ?? false) ||
      route.metaDescription.toLowerCase().includes(q)
    );
  });
}
