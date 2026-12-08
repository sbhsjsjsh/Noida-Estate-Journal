import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import {
  BLOG_POSTS,
  formatDisplayDate,
  getPostBySlug,
  getRelatedPosts,
} from '@/lib/blog-posts';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';
import EditorialImage from '@/components/EditorialImage';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';
import ReadingProgressBar from '@/components/ReadingProgressBar';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Guide Not Found',
      description: 'The requested Noida real estate guide could not be found.',
    };
  }

  const canonical = getCanonicalUrl(`/blog/${post.slug}`);

  return {
    title: {
      absolute: post.metaTitle,
    },
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.relatedKeywords],
    alternates: {
      canonical,
    },
    openGraph: {
      type: 'article',
      url: canonical,
      siteName: SITE_CONFIG.name,
      title: post.metaTitle,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.heroImage,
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
      images: [post.heroImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, 3);
  const canonicalUrl = getCanonicalUrl(`/blog/${post.slug}`);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.h1,
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.relatedKeywords].join(', '),
    image: [`${SITE_CONFIG.url}${post.heroImage}`],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_CONFIG.url,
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

  return (
    <>
      <ReadingProgressBar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 lg:pt-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#646B73]"
        >
          <Link href="/" className="hover:text-[#111315] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link href="/blog" className="hover:text-[#111315] transition-colors">
            Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#111315]">{post.microMarket}</span>
        </nav>

        {/* Article Header */}
        <header className="mt-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#646B73]">
            <span className="font-medium text-[#14532D]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.microMarket}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.updatedAt}>
              Updated {formatDisplayDate(post.updatedAt)}
            </time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
            {post.h1}
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#525860] max-w-3xl">
            {post.excerpt}
          </p>

          <div className="mt-6 pt-5 border-t border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm">
              <span className="font-medium text-[#111315]">
                {post.author.name}
              </span>
              <span className="text-[#646B73]"> · {post.author.role}</span>
            </div>

            <a
              href="#buyer-enquiry"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-xs font-medium text-white transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>{post.cta.buttonLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* Hero Visual + Figure Caption */}
        <figure className="mt-8">
          <EditorialImage
            src={post.heroImage}
            alt={post.heroImageAlt}
            priority
            aspectClass="aspect-[16/9]"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          <figcaption className="mt-2.5 text-xs font-serif italic text-[#646B73]">
            {post.heroImageCaption}
          </figcaption>
        </figure>

        {/* 4-Column Micro-Market Snapshot Strip */}
        <div className="mt-8 py-6 border-y border-[#E5E5E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {post.priceSnapshot.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="text-xs text-[#646B73]">{item.label}</p>
              <p className="font-mono tabular-nums text-base font-semibold text-[#111315]">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Asymmetric 2-Column Editorial Canvas (70% Body / 30% Margin Rail) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Reading Column */}
          <div className="lg:col-span-8 max-w-2xl space-y-10">
            {post.sections.map((section, sectionIdx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="font-serif text-2xl sm:text-[28px] font-medium leading-snug tracking-tight text-[#111315]">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-base leading-[1.78] text-[#2B3036] ${
                      sectionIdx === 0 && pIdx === 0
                        ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#111315]'
                        : ''
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pt-2 text-[15px] leading-relaxed text-[#2B3036] list-disc pl-5 marker:text-[#14532D]">
                    {section.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="pt-2 overflow-x-auto">
                    <div className="rounded-lg border border-[#E5E5E2] overflow-hidden">
                      <table className="w-full min-w-[560px] text-left border-collapse">
                        <thead>
                          <tr className="bg-[#F7F7F5] border-b border-[#E5E5E2] text-xs font-semibold text-[#373D45]">
                            {section.table.headers.map((header) => (
                              <th key={header} className="py-3 px-4">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#ECECE8] text-sm">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="bg-white">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3.5 px-4 ${
                                    cIdx === 0
                                      ? 'font-medium text-[#111315]'
                                      : 'text-[#4B525A] font-mono tabular-nums text-[13px]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {section.callout && (
                  <aside className="mt-4 rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-5 sm:p-6">
                    <p className="text-xs font-semibold text-[#14532D]">
                      {section.callout.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#2B3036]">
                      {section.callout.body}
                    </p>
                  </aside>
                )}
              </section>
            ))}

            {/* Frequently Asked Questions */}
            <section
              id="faqs"
              className="scroll-mt-24 pt-8 border-t border-[#E5E5E2]"
            >
              <h2 className="font-serif text-2xl sm:text-[28px] font-medium tracking-tight text-[#111315]">
                Frequently Asked Questions
              </h2>
              <dl className="mt-6 divide-y divide-[#E5E5E2]">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <dt className="text-base font-semibold text-[#111315]">
                      {faq.question}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-[#4B525A]">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* Dedicated Buyer Enquiry CTA on Every Subpage */}
            <div className="pt-4">
              <BuyerEnquiryForm
                heading={post.cta.heading}
                description={post.cta.description}
                defaultSector={post.cta.defaultSector}
                defaultBudget={post.cta.defaultBudget}
                buttonLabel={post.cta.buttonLabel}
                sourceSlug={post.slug}
              />
            </div>
          </div>

          {/* Right Margin Rail (Table of Contents + SEO Topic Metadata + Quick CTA) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
            <div className="pb-6 border-b border-[#E5E5E2]">
              <h2 className="text-xs font-semibold text-[#111315]">
                In This Guide
              </h2>
              <ol className="mt-3 space-y-2.5 text-sm text-[#525860]">
                {post.sections.map((section, idx) => (
                  <li key={section.id} className="flex items-baseline gap-2.5">
                    <span className="font-mono tabular-nums text-xs text-[#8A9199]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <a
                      href={`#${section.id}`}
                      className="hover:text-[#14532D] transition-colors leading-snug"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li className="flex items-baseline gap-2.5">
                  <span className="font-mono tabular-nums text-xs text-[#8A9199]">
                    {String(post.sections.length + 1).padStart(2, '0')}
                  </span>
                  <a
                    href="#faqs"
                    className="hover:text-[#14532D] transition-colors leading-snug"
                  >
                    Frequently Asked Questions
                  </a>
                </li>
              </ol>
            </div>

            {/* Archival Definition List of Primary & Related Keywords (Zero Pills) */}
            <div className="pb-6 border-b border-[#E5E5E2]">
              <h2 className="text-xs font-semibold text-[#111315]">
                Topic &amp; Search Focus
              </h2>
              <dl className="mt-3 space-y-3 text-sm">
                <div>
                  <dt className="text-xs text-[#646B73]">Primary Keyword</dt>
                  <dd className="mt-0.5 font-medium text-[#111315]">
                    {post.primaryKeyword}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#646B73]">Related Keywords</dt>
                  <dd className="mt-1 text-[#4B525A] leading-relaxed">
                    {post.relatedKeywords.join(' · ')}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#646B73]">Micro-Market</dt>
                  <dd className="mt-0.5 text-[#4B525A]">{post.microMarket}</dd>
                </div>
              </dl>
            </div>

            {/* Quiet Margin CTA Card */}
            <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-5">
              <p className="text-xs font-medium text-[#14532D]">
                Direct Buyer Support
              </p>
              <h2 className="mt-1.5 font-serif text-lg font-medium text-[#111315]">
                Need RERA &amp; Rate Verification?
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#525860]">
                Request verified floor plans, Noida Authority NDC status, and
                current resale quotes for {post.microMarket}.
              </p>
              <a
                href="#buyer-enquiry"
                className="mt-4 inline-flex items-center justify-center gap-1.5 w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-sm font-medium text-white transition-colors"
              >
                <span>Open Buyer Enquiry Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Related Noida Guides (Internal SEO Linking) */}
        <section className="mt-16 pt-12 border-t border-[#E5E5E2]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#14532D]">
                Continue Reading
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[#111315]">
                Related Noida Real Estate Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] hover:text-[#14532D] whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Guides</span>
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((rel) => (
              <article key={rel.slug} className="group flex flex-col">
                <Link
                  href={`/blog/${rel.slug}`}
                  className="block rounded-lg overflow-hidden"
                >
                  <EditorialImage
                    src={rel.heroImage}
                    alt={rel.heroImageAlt}
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </Link>
                <div className="mt-3.5 flex items-center gap-2 text-xs text-[#646B73]">
                  <span className="font-medium text-[#14532D]">
                    {rel.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{rel.readTime}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#111315] group-hover:text-[#14532D] transition-colors">
                  <Link href={`/blog/${rel.slug}`}>{rel.h1}</Link>
                </h3>
              </article>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
