import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Compass } from 'lucide-react';
import type { BlogPostSummary } from '@/lib/blog-types';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';

export const DIRECTORY_PAGE_SIZE = 100;

interface DirectoryIndexViewProps {
  page: number;
  totalPages: number;
  totalGuides: number;
  items: BlogPostSummary[];
  startIndex: number;
  endIndex: number;
  isRoot?: boolean;
}

export default function DirectoryIndexView({
  page,
  totalPages,
  totalGuides,
  items,
  startIndex,
  endIndex,
  isRoot = false,
}: DirectoryIndexViewProps) {
  const canonicalPath = isRoot ? '/directory' : `/directory/${page}`;
  const canonicalUrl = getCanonicalUrl(canonicalPath);

  const breadcrumbJsonLd = {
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
        name: 'HTML Guide Index',
        item: getCanonicalUrl('/directory'),
      },
      ...(!isRoot
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: `Page ${page}`,
              item: canonicalUrl,
            },
          ]
        : []),
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isRoot
      ? `Noida Real Estate HTML Guide Index — ${SITE_CONFIG.name}`
      : `Noida Real Estate Guide Index (Page ${page} of ${totalPages}) — ${SITE_CONFIG.name}`,
    url: canonicalUrl,
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    numberOfItems: items.length,
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);
  const prevHref = page > 1 ? (page === 2 ? '/directory' : `/directory/${page - 1}`) : null;
  const nextHref = page < totalPages ? `/directory/${page + 1}` : null;

  return (
    <div className="bg-white text-[#111315]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />

      <section className="border-b border-[#E5E5E2] bg-[#F7F7F5]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#646B73] mb-5"
          >
            <Link href="/" className="hover:text-[#111315] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            {isRoot ? (
              <span className="text-[#111315] font-medium">HTML Guide Index</span>
            ) : (
              <>
                <Link
                  href="/directory"
                  prefetch={false}
                  className="hover:text-[#111315] transition-colors"
                >
                  HTML Guide Index
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#111315] font-medium">Page {page}</span>
              </>
            )}
          </nav>

          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#14532D] mb-3">
            Crawlable Publication Archive · {SITE_CONFIG.name}
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#111315] max-w-4xl">
            {isRoot
              ? `Complete Noida Real Estate Guide Directory (${totalGuides.toLocaleString('en-IN')} Guides)`
              : `Noida Real Estate Guide Directory — Page ${page} of ${totalPages}`}
          </h1>
          <p className="mt-4 text-base text-[#525860] leading-relaxed max-w-3xl">
            Pure server-rendered HTML index of all {totalGuides.toLocaleString('en-IN')}{' '}
            informational, legal, RERA, livability, and sector buyer guides published on{' '}
            {SITE_CONFIG.name} across 100 Noida, Greater Noida, and YEIDA micro-markets.
          </p>

          <div className="mt-6 pt-5 border-t border-[#E5E5E2] flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-[#525860] tabular-nums">
              <span>
                Total Guides:{' '}
                <strong className="text-[#111315]">
                  {totalGuides.toLocaleString('en-IN')}
                </strong>
              </span>
              <span>
                Showing:{' '}
                <strong className="text-[#111315]">
                  {startIndex.toLocaleString('en-IN')}–{endIndex.toLocaleString('en-IN')}
                </strong>
              </span>
              <span>
                Page:{' '}
                <strong className="text-[#111315]">
                  {page} / {totalPages}
                </strong>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-[#14532D] hover:underline min-h-[44px]"
              >
                <BookOpen className="w-4 h-4" />
                Search & Filter Guides
              </Link>
              <Link
                href="/sectors"
                className="inline-flex items-center gap-1.5 text-[#111315] hover:text-[#14532D] transition-colors min-h-[44px]"
              >
                <Compass className="w-4 h-4" />
                Noida Sectors
              </Link>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[#525860] hover:text-[#111315] transition-colors min-h-[44px]"
              >
                XML Sitemap
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="mb-8 border border-[#E5E5E2] bg-[#F7F7F5] p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.12em] text-[#111315] font-semibold">
              Directory Pages (1–{totalPages}) · 100 Guides Per Page
            </h2>
            <span className="text-xs text-[#646B73]">
              Direct HTML links to every archive page
            </span>
          </div>
          <nav aria-label="Directory page index" className="flex flex-wrap gap-1.5">
            {pageNumbers.map((num) => {
              const isCurrent = num === page;
              const href = num === 1 ? '/directory/1' : `/directory/${num}`;
              return (
                <Link
                  key={num}
                  href={href}
                  prefetch={false}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`inline-flex items-center justify-center min-w-[38px] min-h-[36px] px-2 text-xs font-mono tabular-nums border transition-colors ${
                    isCurrent
                      ? 'bg-[#14532D] text-white border-[#14532D] font-semibold'
                      : 'bg-white text-[#111315] border-[#E5E5E2] hover:border-[#14532D] hover:text-[#14532D]'
                  }`}
                >
                  {num}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-[#E5E5E2]">
          <ol start={startIndex} className="divide-y divide-[#E5E5E2]">
            {items.map((post, idx) => {
              const rowNumber = startIndex + idx;
              return (
                <li
                  key={post.slug}
                  className="py-4 sm:py-5 flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 hover:bg-[#F7F7F5]/60 transition-colors px-2 -mx-2"
                >
                  <span className="font-mono text-xs text-[#646B73] tabular-nums shrink-0 sm:w-14 sm:pt-1">
                    #{String(rowNumber).padStart(4, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="block group"
                    >
                      <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#111315] group-hover:text-[#14532D] transition-colors leading-snug">
                        {post.h1}
                      </h2>
                    </Link>

                    <p className="mt-1.5 text-sm text-[#525860] leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#646B73]">
                      <span className="font-medium text-[#14532D]">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.microMarket}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] text-[#525860]">
                        Keyword: {post.primaryKeyword}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] tabular-nums">
                        Updated {post.updatedAt}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <nav
          aria-label="Directory pagination"
          className="mt-8 pt-6 border-t border-[#E5E5E2] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
        >
          {prevHref ? (
            <Link
              href={prevHref}
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 border border-[#111315] text-sm font-medium text-[#111315] hover:bg-[#111315] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Page ({page - 1})
            </Link>
          ) : (
            <span className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 border border-[#E5E5E2] text-sm text-[#646B73]">
              <ArrowLeft className="w-4 h-4" />
              Start of Directory
            </span>
          )}

          <p className="text-center font-mono text-xs text-[#525860] tabular-nums">
            Page {page} of {totalPages} · {totalGuides.toLocaleString('en-IN')} Guides Indexed
          </p>

          {nextHref ? (
            <Link
              href={nextHref}
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-[#14532D] text-white text-sm font-medium hover:bg-[#0f3f22] transition-colors"
            >
              Next Page ({page + 1})
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <span className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 border border-[#E5E5E2] text-sm text-[#646B73]">
              End of Directory
              <ArrowRight className="w-4 h-4" />
            </span>
          )}
        </nav>
      </section>
    </div>
  );
}
