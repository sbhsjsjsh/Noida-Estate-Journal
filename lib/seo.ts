import type { Metadata } from 'next';
import type { BlogPost } from '@/lib/blog-types';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';

export function ensureBrandInTitle(title: string): string {
  const brand = SITE_CONFIG.name;
  if (title.toLowerCase().includes(brand.toLowerCase())) {
    return title;
  }
  return `${title} | ${brand}`;
}

export function ensureBrandInDescription(description: string): string {
  const brand = SITE_CONFIG.name;
  if (description.toLowerCase().includes(brand.toLowerCase())) {
    return description;
  }
  const trimmed = description.trim().replace(/[.\s]+$/, '');
  const suffix = ` — ${brand}.`;
  if (trimmed.length + suffix.length <= 165) {
    return `${trimmed}${suffix}`;
  }
  const maxBase = Math.max(80, 165 - suffix.length);
  const clipped = trimmed.slice(0, maxBase).replace(/\s+\S*$/, '');
  return `${clipped}${suffix}`;
}

export const DEFAULT_ROBOTS_DIRECTIVES: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  image = '/images/hero_noida_skyline_1796716394999.jpg',
}: PageMetadataInput): Metadata {
  const canonical = getCanonicalUrl(path);
  const fullImageUrl = image.startsWith('http')
    ? image
    : `${SITE_CONFIG.url}${image}`;
  const brandedTitle = ensureBrandInTitle(title);
  const brandedDescription = ensureBrandInDescription(description);
  const mergedKeywords = Array.from(
    new Set([...(keywords ?? []), SITE_CONFIG.name])
  );

  return {
    title: {
      absolute: brandedTitle,
    },
    description: brandedDescription,
    keywords: mergedKeywords,
    alternates: {
      canonical,
    },
    robots: DEFAULT_ROBOTS_DIRECTIVES,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: brandedTitle,
      description: brandedDescription,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: brandedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description: brandedDescription,
      images: [fullImageUrl],
    },
  };
}

export function buildBlogPostMetadata(post: BlogPost): Metadata {
  const canonical = getCanonicalUrl(`/blog/${post.slug}`);
  const fullImageUrl = post.heroImage.startsWith('http')
    ? post.heroImage
    : `${SITE_CONFIG.url}${post.heroImage}`;
  const brandedTitle = ensureBrandInTitle(post.metaTitle);
  const brandedDescription = ensureBrandInDescription(post.metaDescription);
  const mergedKeywords = Array.from(
    new Set([post.primaryKeyword, ...post.relatedKeywords, SITE_CONFIG.name])
  );

  return {
    title: {
      absolute: brandedTitle,
    },
    description: brandedDescription,
    keywords: mergedKeywords,
    authors: [{ name: post.author.name }],
    alternates: {
      canonical,
    },
    robots: DEFAULT_ROBOTS_DIRECTIVES,
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: brandedTitle,
      description: brandedDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      tags: mergedKeywords,
      authors: [post.author.name],
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: post.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description: brandedDescription,
      images: [fullImageUrl],
    },
  };
}

export function buildBlogPostJsonLd(post: BlogPost) {
  const canonicalUrl = getCanonicalUrl(`/blog/${post.slug}`);
  const fullImageUrl = post.heroImage.startsWith('http')
    ? post.heroImage
    : `${SITE_CONFIG.url}${post.heroImage}`;

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.h1,
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.relatedKeywords].join(', '),
    articleSection: post.category,
    inLanguage: 'en-IN',
    image: [fullImageUrl],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/icon`,
        width: 192,
        height: 192,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: SITE_CONFIG.name,
        item: `${SITE_CONFIG.url}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Guides',
        item: getCanonicalUrl('/blog'),
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.h1,
        item: canonicalUrl,
      },
    ],
  };

  return { article, faq, breadcrumb };
}
