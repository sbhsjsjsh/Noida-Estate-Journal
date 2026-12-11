export type BlogCategory =
  | 'Luxury Residential'
  | 'Ready to Move'
  | 'Plots & Land'
  | 'Commercial'
  | 'Legal & RERA';

export interface ArticleTable {
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface BlogPost {
  slug: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  category: BlogCategory;
  microMarket: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  featured?: boolean;
  isProgrammatic?: boolean;
  searchIntent?: string;
  author: {
    name: string;
    role: string;
  };
  heroImage: string;
  heroImageAlt: string;
  heroImageCaption: string;
  priceSnapshot: {
    label: string;
    value: string;
  }[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  cta: {
    heading: string;
    description: string;
    defaultSector: string;
    defaultBudget: string;
    buttonLabel: string;
  };
}

export interface BlogPostSummary {
  slug: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  category: BlogCategory;
  microMarket: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  heroImage: string;
  heroImageAlt: string;
  featured?: boolean;
  isProgrammatic?: boolean;
  searchIntent?: string;
}
