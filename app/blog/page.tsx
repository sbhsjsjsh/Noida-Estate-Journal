import { getAllPostSummaries } from '@/lib/blog-posts';
import { buildPageMetadata } from '@/lib/seo';
import BlogArchiveClient from '@/components/BlogArchiveClient';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata = buildPageMetadata({
  title: '22,500+ Noida Real Estate Guides & Informational Reports',
  description:
    'Browse 22,510 verified Noida real estate SEO & informational guides on Noida Estate Journal across 150 Noida, Greater Noida & YEIDA sectors, 2026 rates & RERA.',
  path: '/blog',
  keywords: [
    'Noida real estate blog',
    'Noida property guides',
    'Noida Estate Journal',
    'Noida real estate informational guides',
    'Sector 150 Noida flats',
    'UP RERA verification Noida',
  ],
});

const INITIAL_PAGE_SIZE = 24;

export default function BlogIndexPage() {
  const allSummaries = getAllPostSummaries();
  const initialPosts = allSummaries.slice(0, INITIAL_PAGE_SIZE);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-8">
        <p className="text-xs font-medium text-[#14532D]">
          Noida Estate Journal · {allSummaries.length.toLocaleString('en-IN')}{' '}
          Published Research &amp; Informational Guides
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Noida Real Estate Guides &amp; Informational Library
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525860]">
          Search across {allSummaries.length.toLocaleString('en-IN')} structured
          buyer and informational guides covering 150 Noida, Greater Noida, and
          YEIDA sectors—each with direct answers, 2026 rate tables, Authority
          registry rules, and FAQs.
        </p>
      </div>

      <BlogArchiveClient
        initialPosts={initialPosts}
        totalAll={allSummaries.length}
        pageSize={INITIAL_PAGE_SIZE}
      />

      <div className="mt-16">
        <BuyerEnquiryForm
          heading="Looking for a Specific Noida Project or Sector?"
          description="Tell us the project name, sector, or budget range you are evaluating and receive a verified comparison brief from Noida Estate Journal."
          sourceSlug="blog-index"
        />
      </div>
    </div>
  );
}
