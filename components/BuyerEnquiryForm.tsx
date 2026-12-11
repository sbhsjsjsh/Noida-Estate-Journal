'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

interface BuyerEnquiryFormProps {
  heading?: string;
  description?: string;
  defaultSector?: string;
  defaultBudget?: string;
  buttonLabel?: string;
  sourceSlug?: string;
  compact?: boolean;
}

const PROPERTY_TYPES = [
  '3 BHK / 4 BHK Luxury Flat',
  'Ready-to-Move Resale Flat',
  'YEIDA / Yamuna Expressway Plot',
  'Commercial Lockable Office',
  'UP RERA & Registry Check',
];

const SECTOR_OPTIONS = [
  'Sector 137 & Sector 142 Noida Expressway',
  'Sector 44 & Central Noida Plots',
  'Sector 104 & Sector 107 Noida',
  'Sector 105 & Expressway Plotted Sectors',
  'Sector 150 & Noida Expressway',
  'Greater Noida West (Noida Extension)',
  'Yamuna Expressway & YEIDA Sectors',
  'Sector 62 & Sector 142 Noida',
  'Central Noida (Sectors 74–79)',
  'All Noida & Greater Noida Sectors',
];

const BUDGET_OPTIONS = [
  'Under ₹1 Cr',
  '₹1 Cr – ₹1.75 Cr',
  '₹1.5 Cr – ₹3 Cr',
  '₹2.5 Cr – ₹4.5 Cr',
  'Above ₹4.5 Cr',
  '₹75 Lakh – ₹2 Cr',
];

export default function BuyerEnquiryForm({
  heading = 'Request Verified Noida Property Shortlist',
  description = 'Share your budget and preferred Noida micro-market. Receive RERA-verified floor plans, current transaction rates, and registry status within 2 business hours.',
  defaultSector = 'Sector 150 & Noida Expressway',
  defaultBudget = '₹1.5 Cr – ₹3 Cr',
  buttonLabel = 'Send Buyer Enquiry',
  sourceSlug = 'direct',
  compact = false,
}: BuyerEnquiryFormProps) {
  const sectorOptions = SECTOR_OPTIONS.includes(defaultSector)
    ? SECTOR_OPTIONS
    : [defaultSector, ...SECTOR_OPTIONS];
  const budgetOptions = BUDGET_OPTIONS.includes(defaultBudget)
    ? BUDGET_OPTIONS
    : [defaultBudget, ...BUDGET_OPTIONS];

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [sector, setSector] = useState(defaultSector || sectorOptions[0]);
  const [budget, setBudget] = useState(defaultBudget || budgetOptions[2]);
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceId: string;
    fullName: string;
    sector: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[\s()-]/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!/^(?:\+?91)?[6-9]\d{9}$/.test(cleanedPhone)) {
      setErrorMessage('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: cleanedPhone,
          email: email.trim(),
          propertyType,
          sector,
          budget,
          notes: notes.trim(),
          sourceSlug,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(
          typeof data.error === 'string'
            ? data.error
            : 'Unable to submit enquiry. Please check your details.'
        );
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        fullName: trimmedName,
        sector,
      });
    } catch {
      setErrorMessage(
        'Network issue while submitting your enquiry. Please try again or call our desk directly.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="buyer-enquiry"
      aria-labelledby="buyer-enquiry-heading"
      className={`rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8 lg:p-10'
      }`}
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#14532D]">
          Buyer Enquiry Desk · Zero-Brokerage Advisory
        </p>
        <h2
          id="buyer-enquiry-heading"
          className="mt-2 font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#111315]"
        >
          {heading}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#525860]">
          {description}
        </p>
      </div>

      {confirmation ? (
        <div
          role="status"
          className="mt-6 rounded-md border border-[#14532D]/25 bg-white p-6"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="text-base font-semibold text-[#111315]">
                Enquiry Confirmed · Ref{' '}
                <span className="font-mono tabular-nums">
                  {confirmation.referenceId}
                </span>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#525860]">
                Thank you, {confirmation.fullName}. Our Noida advisory team has
                logged your request for{' '}
                <span className="font-medium text-[#111315]">
                  {confirmation.sector}
                </span>{' '}
                and will share verified RERA details and pricing shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmation(null);
                  setFullName('');
                  setPhone('');
                  setEmail('');
                  setNotes('');
                }}
                className="mt-4 inline-flex items-center text-sm font-medium text-[#14532D] hover:underline min-h-[40px]"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`name-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id={`name-${sourceSlug}`}
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Amit Sharma"
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor={`phone-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Mobile Number (India) *
              </label>
              <input
                id={`phone-${sourceSlug}`}
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98110 XXXXX"
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3.5 py-2 text-sm font-mono tabular-nums text-[#111315] placeholder:font-sans placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor={`type-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Property Requirement
              </label>
              <select
                id={`type-${sourceSlug}`}
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`sector-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Preferred Noida Corridor
              </label>
              <select
                id={`sector-${sourceSlug}`}
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              >
                {sectorOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`budget-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Budget Range
              </label>
              <select
                id={`budget-${sourceSlug}`}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3 py-2 text-sm text-[#111315] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor={`email-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Email Address (Optional, for PDF cost sheet)
              </label>
              <input
                id={`email-${sourceSlug}`}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor={`notes-${sourceSlug}`}
                className="block text-xs font-medium text-[#373D45] mb-1.5"
              >
                Specific Project or Possession Timeline (Optional)
              </label>
              <input
                id={`notes-${sourceSlug}`}
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Ready-to-move 3 BHK with registry"
                className="w-full min-h-[44px] rounded-md border border-[#D4D6D9] bg-white px-3.5 py-2 text-sm text-[#111315] placeholder:text-[#8A9199] focus:border-[#14532D] focus:outline-none focus:ring-1 focus:ring-[#14532D]"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#14532D] hover:bg-[#0F3F22] disabled:opacity-60 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
            >
              <span>{submitting ? 'Submitting Enquiry...' : buttonLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={`tel:${SITE_CONFIG.phoneHref}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#373D45] hover:text-[#14532D] min-h-[44px]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {SITE_CONFIG.phoneDisplay}
              </span>
            </a>
          </div>
        </form>
      )}
    </section>
  );
}
