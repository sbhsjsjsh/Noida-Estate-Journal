import type { Metadata } from 'next';
import Link from 'next/link';
import { MARKET_RATE_ROWS } from '@/lib/noida-market-data';
import { getCanonicalUrl } from '@/lib/site-config';
import MarketRatesClient from '@/components/MarketRatesClient';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata: Metadata = {
  title: 'Noida Property Rates 2026: Sector-Wise Price Matrix',
  description:
    'Check updated Q4 2026 Noida property rates per sq.ft and per sq.m across Noida Expressway, Greater Noida West, YEIDA plots, and Sector 62/142 offices.',
  alternates: {
    canonical: getCanonicalUrl('/market-rates'),
  },
  openGraph: {
    title: 'Noida Property Rates 2026: Sector-Wise Price Matrix',
    description:
      'Compare Noida residential flat prices, YEIDA plot rates, commercial rental yields, and Noida Authority registry status.',
    url: getCanonicalUrl('/market-rates'),
    type: 'website',
  },
};

export default function MarketRatesPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-8">
        <p className="text-xs font-medium text-[#14532D]">
          Benchmark Index · Q4 2026 Verified Transactions
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Noida Property Rates &amp; Rental Yield Matrix (2026)
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525860]">
          Indicative transaction ranges across Noida, Greater Noida West, and
          YEIDA corridors. Filter by asset class below to compare capital rates,
          gross yields, and registry standing.
        </p>
      </div>

      <MarketRatesClient rows={MARKET_RATE_ROWS} />

      <div className="mt-8 rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm leading-relaxed text-[#4B525A] max-w-3xl">
          Statutory closing costs in Gautam Buddh Nagar total{' '}
          <span className="font-mono tabular-nums font-medium text-[#111315]">
            8%
          </span>{' '}
          (7% stamp duty + 1% registration fee), with a ₹10,000 stamp duty
          rebate for female homebuyers. Ready-to-move OC flats attract 0% GST.
        </p>
        <Link
          href="/blog/up-rera-verification-and-registry-checklist-noida-homebuyers"
          className="text-sm font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
        >
          Read Registry Checklist
        </Link>
      </div>

      <div className="mt-14">
        <BuyerEnquiryForm
          heading="Request Tower-Wise Transaction Quotes & Cost Sheet"
          description="Actual transaction rates vary by floor height, park facing, and builder inventory vs. resale. Request a verified all-inclusive price breakdown."
          sourceSlug="market-rates"
        />
      </div>
    </div>
  );
}
