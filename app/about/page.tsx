import type { Metadata } from 'next';
import Link from 'next/link';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';
import { BLOG_POSTS } from '@/lib/blog-posts';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata: Metadata = {
  title: 'About Noida Estate Journal & Editorial Standards',
  description:
    'Learn how Noida Estate Journal verifies Noida property rates, UP RERA records, Noida Authority registry status, and publishes structured SEO buyer guides.',
  alternates: {
    canonical: getCanonicalUrl('/about'),
  },
  openGraph: {
    title: 'About Noida Estate Journal & Editorial Standards',
    description:
      'Our independent research methodology for Noida, Greater Noida West, and Yamuna Expressway real estate coverage.',
    url: getCanonicalUrl('/about'),
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-10 border-b border-[#E5E5E2]">
        <p className="text-xs font-medium text-[#14532D]">
          Editorial Standards &amp; Research Method
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Independent Real Estate Reporting for Noida Homebuyers
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#525860]">
          {SITE_CONFIG.name} publishes data-backed buyer guides covering
          residential, plotted, and commercial real estate across Noida,
          Greater Noida West, and the Yamuna Expressway corridor.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-[#E5E5E2]">
        <div>
          <p className="font-mono tabular-nums text-xs text-[#14532D]">01</p>
          <h2 className="mt-2 font-serif text-xl font-medium text-[#111315]">
            UP RERA &amp; Authority Checks
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525860]">
            Every corridor report cross-references sanctioned plans on
            up-rera.in, Occupation Certificate status, and Noida Authority /
            GNIDA / YEIDA land-dues disclosures before recommending a micro-market.
          </p>
        </div>

        <div>
          <p className="font-mono tabular-nums text-xs text-[#14532D]">02</p>
          <h2 className="mt-2 font-serif text-xl font-medium text-[#111315]">
            Transaction-Led Rate Tables
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525860]">
            Instead of quoting inflated brochure launch prices, our rate tables
            document realistic all-inclusive transaction bands, carpet-area
            efficiency, and statutory stamp duty outlays.
          </p>
        </div>

        <div>
          <p className="font-mono tabular-nums text-xs text-[#14532D]">03</p>
          <h2 className="mt-2 font-serif text-xl font-medium text-[#111315]">
            Clean Search Indexing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#525860]">
            Every published guide ships with a unique Meta Title, Meta
            Description, H1, structured Article and FAQ JSON-LD, and registers
            automatically in our dynamic{' '}
            <Link href="/sitemap.xml" className="text-[#14532D] underline">
              XML Sitemap
            </Link>{' '}
            and{' '}
            <Link href="/robots.txt" className="text-[#14532D] underline">
              robots.txt
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-10 pb-12 border-b border-[#E5E5E2] max-w-3xl">
        <h2 className="font-serif text-2xl font-medium text-[#111315]">
          Active Indexed Publication Scope
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#525860]">
          Currently indexing{' '}
          <span className="font-mono tabular-nums font-medium text-[#111315]">
            {BLOG_POSTS.length}
          </span>{' '}
          in-depth Noida guides alongside sector directories and Q4 2026 market
          benchmarks. New keyword-focused guides added to the editorial registry
          are immediately discoverable by search crawlers via{' '}
          <span className="font-mono text-xs text-[#111315]">/sitemap.xml</span>
          .
        </p>
      </div>

      <div className="mt-12">
        <BuyerEnquiryForm
          heading="Connect With Our Noida Research Desk"
          description="Have a question about a specific Noida sector, project registry status, or upcoming infrastructure corridor?"
          sourceSlug="about-page"
        />
      </div>
    </div>
  );
}
