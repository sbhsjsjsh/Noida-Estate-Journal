import type { Metadata } from 'next';
import type { BlogPost } from '@/lib/blog-posts';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';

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

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: DEFAULT_ROBOTS_DIRECTIVES,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [fullImageUrl],
    },
  };
}

export function buildBlogPostMetadata(post: BlogPost): Metadata {
  const canonical = getCanonicalUrl(`/blog/${post.slug}`);
  const fullImageUrl = post.heroImage.startsWith('http')
    ? post.heroImage
    : `${SITE_CONFIG.url}${post.heroImage}`;

  return {
    title: {
      absolute: post.metaTitle,
    },
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.relatedKeywords],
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
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      section: post.category,
      tags: [post.primaryKeyword, ...post.relatedKeywords],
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
      title: post.metaTitle,
      description: post.metaDescription,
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
