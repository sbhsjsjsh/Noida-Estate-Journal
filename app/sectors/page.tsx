import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NOIDA_SECTORS } from '@/lib/noida-market-data';
import { getCanonicalUrl } from '@/lib/site-config';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata: Metadata = {
  title: 'Noida Real Estate Sectors & Micro-Markets Guide',
  description:
    'Compare top Noida real estate sectors including Sector 150, Sector 128, Greater Noida West, YEIDA Sector 18 & 20, and Sector 62 with metro access and 2026 rates.',
  alternates: {
    canonical: getCanonicalUrl('/sectors'),
  },
  openGraph: {
    title: 'Noida Real Estate Sectors & Micro-Markets Guide | Noida Estate Journal',
    description:
      'Side-by-side profiles of residential, plotted, and commercial micro-markets across Noida and Greater Noida.',
    url: getCanonicalUrl('/sectors'),
    type: 'website',
  },
};

export default function SectorsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-10 border-b border-[#E5E5E2]">
        <p className="text-xs font-medium text-[#14532D]">
          Micro-Market Directory · Gautam Buddh Nagar
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Noida Real Estate Sectors &amp; Growth Corridors
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525860]">
          Evaluate residential livability, metro connectivity, 3-year capital
          growth, and typical property formats across six high-demand Noida
          micro-markets.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {NOIDA_SECTORS.map((sector, index) => (
          <article
            key={sector.id}
            className="rounded-lg border border-[#E5E5E2] bg-white p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#646B73]">
                <span className="font-medium text-[#14532D]">
                  {String(index + 1).padStart(2, '0')}. {sector.corridor}
                </span>
                <span className="font-mono tabular-nums font-medium text-[#14532D]">
                  3Y: {sector.threeYearGrowth}
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-2xl font-medium text-[#111315]">
                {sector.name}
              </h2>

              <dl className="mt-5 divide-y divide-[#ECECE8] text-sm">
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#646B73]">2026 Avg. Rate</dt>
                  <dd className="font-mono tabular-nums font-medium text-[#111315]">
                    {sector.avgRateSqFt}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#646B73]">Primary Inventory</dt>
                  <dd className="text-[#2B3036] sm:text-right">
                    {sector.propertyTypes}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#646B73]">Metro &amp; Transit</dt>
                  <dd className="text-[#2B3036] sm:text-right">
                    {sector.metroAccess}
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-[#646B73]">Best Suited For</dt>
                  <dd className="text-[#2B3036] sm:text-right">
                    {sector.buyerFit}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 pt-4 border-t border-[#ECECE8] flex items-center justify-between gap-4">
              <Link
                href={`/blog/${sector.relatedGuideSlug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:underline"
              >
                <span>Read Deep-Dive Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href="#buyer-enquiry"
                className="text-xs font-medium text-[#525860] hover:text-[#111315] whitespace-nowrap"
              >
                Enquire
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <BuyerEnquiryForm
          heading="Unsure Which Noida Sector Matches Your Budget?"
          description="Share your daily workplace commute, family requirements, and budget. We compare two or three short-listed sectors side by side."
          sourceSlug="sectors-directory"
        />
      </div>
    </div>
  );
}
