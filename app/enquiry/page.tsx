import type { Metadata } from 'next';
import { Mail, MapPin, Phone } from 'lucide-react';
import { getCanonicalUrl, SITE_CONFIG } from '@/lib/site-config';
import BuyerEnquiryForm from '@/components/BuyerEnquiryForm';

export const metadata: Metadata = {
  title: 'Noida Property Buyer Enquiry & RERA Verification Desk',
  description:
    'Submit a Noida property buyer enquiry for RERA-checked luxury flats, ready-to-move 3 BHK homes, YEIDA plots, or commercial offices with zero brokerage.',
  alternates: {
    canonical: getCanonicalUrl('/enquiry'),
  },
  openGraph: {
    title: 'Noida Property Buyer Enquiry & RERA Verification Desk',
    description:
      'Connect with our Noida real estate advisory desk for verified floor plans, registry checks, and transparent cost sheets.',
    url: getCanonicalUrl('/enquiry'),
    type: 'website',
  },
};

export default function EnquiryPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="max-w-3xl pb-8">
        <p className="text-xs font-medium text-[#14532D]">
          Direct Buyer Consultation
        </p>
        <h1 className="mt-2 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-[#111315]">
          Noida Property Buyer Enquiry Desk
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#525860]">
          Tell us what you are evaluating in Noida, Greater Noida West, or the
          Yamuna Expressway belt. Every response includes verified UP RERA IDs,
          realistic all-inclusive pricing, and registry status notes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <BuyerEnquiryForm
            heading="Share Your Property Requirements"
            description="No spam calls or shared broker lists. One dedicated Noida advisor responds within 2 business hours."
            sourceSlug="enquiry-page"
          />
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-lg border border-[#E5E5E2] bg-white p-6">
            <h2 className="font-serif text-xl font-medium text-[#111315]">
              What You Receive
            </h2>
            <ol className="mt-4 space-y-3 text-sm text-[#4B525A]">
              <li className="flex gap-3">
                <span className="font-mono tabular-nums text-xs text-[#14532D] mt-0.5">
                  01
                </span>
                <span>
                  Shortlist of 3–4 matching RERA-registered projects or verified
                  resale societies.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono tabular-nums text-xs text-[#14532D] mt-0.5">
                  02
                </span>
                <span>
                  All-inclusive cost sheet detailing BSP, PLC, GST (if any),
                  stamp duty, and Noida Authority registry standing.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono tabular-nums text-xs text-[#14532D] mt-0.5">
                  03
                </span>
                <span>
                  Optional scheduled site visit across Noida Expressway, Greater
                  Noida West, or YEIDA sectors.
                </span>
              </li>
            </ol>
          </div>

          <div className="rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] p-6 space-y-4 text-sm">
            <h2 className="font-serif text-lg font-medium text-[#111315]">
              Noida Advisory Office
            </h2>
            <div className="flex items-start gap-3 text-[#4B525A]">
              <MapPin
                className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.officeAddress}</span>
            </div>
            <div className="flex items-center gap-3 text-[#4B525A]">
              <Phone
                className="w-4 h-4 text-[#14532D] shrink-0"
                aria-hidden="true"
              />
              <a
                href={`tel:${SITE_CONFIG.phoneHref}`}
                className="font-mono tabular-nums hover:text-[#14532D]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3 text-[#4B525A]">
              <Mail
                className="w-4 h-4 text-[#14532D] shrink-0"
                aria-hidden="true"
              />
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-[#14532D] break-all"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
