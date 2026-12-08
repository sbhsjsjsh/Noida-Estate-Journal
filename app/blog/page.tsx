import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { getCanonicalUrl } from '@/lib/site-config';
import BlogArchiveClient from '@/components/BlogArchiveClient';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata: Metadata = {
  title: 'Noida Real Estate Guides & Property Blog',
  description:
    'Browse verified Noida real estate SEO guides covering Sector 150 luxury flats, Greater Noida West 3 BHK resale, YEIDA plots near Jewar Airport, and UP RERA checks.',
  alternates: {
    canonical: getCanonicalUrl('/blog'),
  },
  openGraph: {
    title: 'Noida Real Estate Guides & Property Blog | Noida Estate Journal',
    description:
      'Sector-by-sector Noida real estate research, RERA checklists, and verified buyer guides updated regularly.',
    url: getCanonicalUrl('/blog'),
    type: 'website',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-8">
        <p className="text-xs font-medium text-[#14532D]">
          Noida Property Research Index
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Noida Real Estate Guides &amp; Corridor Reports
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525860]">
          Every guide focuses on a specific Noida micro-market or legal topic
          with verified rate tables, UP RERA checkpoints, and direct buyer
          advisory.
        </p>
      </div>

      <BlogArchiveClient posts={BLOG_POSTS} />

      <div className="mt-16">
        <BuyerEnquiryForm
          heading="Looking for a Specific Noida Project or Sector?"
          description="Tell us the project name, sector, or budget range you are evaluating and receive a verified comparison brief."
          sourceSlug="blog-index"
        />
      </div>
    </div>
  );
}
