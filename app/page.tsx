import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  BLOG_POSTS,
  formatDisplayDate,
  getTotalBlogPostCount,
} from '@/lib/blog-posts';
import { SITE_CONFIG } from '@/lib/site-config';
import EditorialImage from '@/components/EditorialImage';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

const MARKET_STRIP = [
  {
    label: 'Noida Expressway (Sec 150)',
    value: '₹12,800 – ₹16,500',
    unit: 'per sq.ft · Luxury 3 & 4 BHK',
  },
  {
    label: 'Greater Noida West',
    value: '₹7,400 – ₹10,200',
    unit: 'per sq.ft · Ready 3 BHK',
  },
  {
    label: 'YEIDA Plots (Sec 18 & 20)',
    value: '₹62,000 – ₹88,000',
    unit: 'per sq.m · Near Jewar Airport',
  },
  {
    label: 'Commercial Office Yield',
    value: '6.8% – 8.5%',
    unit: 'gross p.a. · Sec 62 & 142',
  },
];

export default function HomePage() {
  const leadPost = BLOG_POSTS[0];
  const secondaryPosts = BLOG_POSTS.slice(1, 4);
  const allArchivePosts = BLOG_POSTS;
  const totalLiveGuides = getTotalBlogPostCount();

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    alternateName: [...SITE_CONFIG.alternateNames],
    url: `${SITE_CONFIG.url}/`,
    description: SITE_CONFIG.description,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />
      {/* Hero / Lead Editorial Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#14532D]">
                {SITE_CONFIG.name} · Q4 2026 Research Edition
              </p>
              <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.35rem)] font-medium leading-[1.1] tracking-tight text-[#111315]">
                Verified Noida Property Guides for Informed Homebuyers.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#525860]">
                Independent sector analysis, UP RERA verification checklists,
                and real transaction rates across Noida Expressway, Greater
                Noida West, and the Yamuna Expressway corridor.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E5E2]">
              <p className="text-xs text-[#646B73]">
                Featured Guide · {leadPost.microMarket} · {leadPost.readTime}
              </p>
              <h2 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[#111315]">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  prefetch={false}
                  className="hover:text-[#14532D] transition-colors"
                >
                  {leadPost.h1}
                </Link>
              </h2>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  prefetch={false}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Read Featured Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog"
                  prefetch={false}
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] text-sm font-medium text-[#111315] hover:text-[#14532D] underline underline-offset-4 decoration-[#D4D6D9] hover:decoration-[#14532D] transition-colors whitespace-nowrap"
                >
                  Browse All Guides
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col">
            <Link
              href={`/blog/${leadPost.slug}`}
              prefetch={false}
              className="block flex-1 relative min-h-[260px] sm:min-h-[360px] lg:min-h-full rounded-lg overflow-hidden"
            >
              <EditorialImage
                src={leadPost.heroImage}
                alt={leadPost.heroImageAlt}
                priority
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full"
                sizes="(max-width: 1024px) 100vw, 700px"
              />
            </Link>
            <p className="mt-2.5 text-xs font-serif italic text-[#646B73]">
              {leadPost.heroImageCaption}
            </p>
          </div>
        </div>

        {/* Full-Width 4-Column Market Benchmark Strip */}
        <div className="mt-10 pt-8 border-t border-[#E5E5E2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MARKET_STRIP.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-xs text-[#646B73]">{metric.label}</p>
              <p className="font-mono tabular-nums text-lg font-semibold text-[#111315]">
                {metric.value}
              </p>
              <p className="text-xs text-[#525860]">{metric.unit}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Editorial Features */}
      <section className="border-t border-[#E5E5E2] bg-[#F7F7F5]/60 py-14 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E5E5E2]">
            <div>
              <p className="text-xs font-medium text-[#14532D]">
                01. Corridor Briefings
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111315]">
                Essential Noida Buyer Guides
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] hover:text-[#14532D] whitespace-nowrap"
            >
              <span>View all guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            {secondaryPosts.map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch={false}
                  className="block rounded-lg overflow-hidden"
                >
                  <EditorialImage
                    src={post.heroImage}
                    alt={post.heroImageAlt}
                    aspectClass="aspect-[4/3]"
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </Link>

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#646B73]">
                  <span className="font-medium text-[#14532D]">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedAt}>
                    {formatDisplayDate(post.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-[#111315] group-hover:text-[#14532D] transition-colors">
                  <Link href={`/blog/${post.slug}`} prefetch={false}>
                    {post.h1}
                  </Link>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#525860] flex-1">
                  {post.excerpt}
                </p>

                <div className="mt-4 pt-3 border-t border-[#E5E5E2] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#646B73] truncate">
                    {post.microMarket}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#111315] hover:text-[#14532D] whitespace-nowrap shrink-0"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tier 3: Complete Published Slug Directory */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E5E2]">
          <div>
            <p className="text-xs font-medium text-[#14532D]">
              02. Research Archive · {totalLiveGuides.toLocaleString('en-IN')}{' '}
              Live Guides Across 150 Sectors
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111315]">
              Featured Pillar Guides &amp; Full Sector Library
            </h2>
          </div>
          <Link
            href="/blog"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0F3F22] whitespace-nowrap"
          >
            <span>
              Browse All {totalLiveGuides.toLocaleString('en-IN')} Guides
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-[#E5E5E2]">
          {allArchivePosts.map((post, index) => (
            <article
              key={post.slug}
              className="py-5 flex flex-col md:flex-row md:items-baseline justify-between gap-3 md:gap-8"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono tabular-nums text-xs text-[#646B73] shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#646B73]">
                    <span className="font-medium text-[#14532D]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.microMarket}</span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.publishedAt}>
                      {formatDisplayDate(post.publishedAt)}
                    </time>
                  </div>
                  <h3 className="mt-1 font-serif text-lg sm:text-xl font-medium text-[#111315]">
                    <Link
                      href={`/blog/${post.slug}`}
                      prefetch={false}
                      className="hover:text-[#14532D] transition-colors"
                    >
                      {post.h1}
                    </Link>
                  </h3>
                  <p className="mt-1 text-xs text-[#646B73]">
                    Primary Keyword: {post.primaryKeyword}
                  </p>
                </div>
              </div>

              <div className="pl-8 md:pl-0 shrink-0">
                <Link
                  href={`/blog/${post.slug}`}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111315] hover:text-[#14532D] whitespace-nowrap min-h-[40px]"
                >
                  <span>Open Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#525860]">
            Explore all{' '}
            <span className="font-mono tabular-nums font-semibold text-[#111315]">
              {totalLiveGuides.toLocaleString('en-IN')}
            </span>{' '}
            search-intent &amp; informational Noida real estate guides covering 150 sectors across
            Central Noida, Expressway, Greater Noida West, and YEIDA.
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/directory"
              prefetch={false}
              className="inline-flex items-center justify-center px-4 py-2.5 min-h-[44px] rounded-md border border-[#E5E5E2] hover:border-[#14532D] text-sm font-medium text-[#111315] hover:text-[#14532D] transition-colors whitespace-nowrap"
            >
              HTML Sitemap Index
            </Link>
            <Link
              href="/blog"
              prefetch={false}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] text-sm font-medium text-white transition-colors whitespace-nowrap"
            >
              <span>Open Complete {totalLiveGuides.toLocaleString('en-IN')} Directory</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Buyer Enquiry Conversion Section */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <BuyerEnquiryForm sourceSlug="homepage" />
      </section>
    </div>
  );
}
