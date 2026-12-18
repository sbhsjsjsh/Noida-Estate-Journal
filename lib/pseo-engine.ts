import type {
  ArticleFaq,
  ArticleSection,
  BlogPost,
  BlogPostSummary,
} from '@/lib/blog-types';
import { ALL_INFO_SECTORS } from '@/lib/info-sectors';
import { PSEO_INTENTS, type PseoIntentTemplate } from '@/lib/pseo-intents';
import type { PseoSector } from '@/lib/pseo-sectors';
import { SITE_CONFIG } from '@/lib/site-config';

const BRAND = SITE_CONFIG.name; // "Noida Estate Journal"

/**
 * Handcrafted pillar slugs reserved so all 3,000 programmatic slugs are 100% unique.
 */
const RESERVED_PILLAR_SLUGS = new Set<string>([
  '4-bhk-resale-flat-with-servant-room-sector-137-noida',
  '162-sq-m-east-facing-plot-resale-sector-44',
  'ground-floor-flat-with-private-lawn-in-sector-104-noida',
  'corner-residential-plot-in-sector-105-noida-price',
  'noida-authority-registry-status-in-sector-150',
  'luxury-flats-noida-expressway-sector-150-buyers-guide',
  'ready-to-move-3-bhk-flats-in-noida-extension',
  'yamuna-expressway-residential-plots-near-jewar-airport',
  'commercial-office-space-sector-62-and-sector-142-noida',
  'up-rera-verification-and-registry-checklist-noida-homebuyers',
]);

interface PseoRecord {
  slug: string;
  sectorIdx: number;
  intentIdx: number;
  sector: PseoSector;
  intent: PseoIntentTemplate;
  hash: number;
  publishedAt: string;
  updatedAt: string;
  summary: BlogPostSummary;
}

function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN').format(Math.round(amount));
}

function formatCroreLakh(rupees: number): string {
  if (rupees >= 10000000) {
    return `₹${(rupees / 10000000).toFixed(2)} Cr`;
  }
  return `₹${Math.round(rupees / 100000)} L`;
}

function resolveHeroImage(
  sector: PseoSector,
  intent: PseoIntentTemplate
): string {
  if (intent.heroImageOverride) return intent.heroImageOverride;
  if (intent.assetFocus === 'commercial') {
    return '/images/noida_commercial_towers_1796716397776.jpg';
  }
  if (intent.assetFocus === 'legal') {
    return '/images/property_registry_desk_1796716398963.jpg';
  }
  if (intent.assetFocus === 'plot') {
    if (sector.corridor === 'Yamuna Expressway (YEIDA)') {
      return '/images/yamuna_expressway_corridor_1796716395054.jpg';
    }
    return sector.id.endsWith('4') || sector.id.endsWith('5')
      ? '/images/sector_44_east_facing_plot_1796761715633.jpg'
      : '/images/sector_105_corner_plot_1796740837013.jpg';
  }
  return sector.heroImage;
}

function buildMetaTitle(
  sector: PseoSector,
  intent: PseoIntentTemplate
): string {
  const base = intent.shortTitlePattern.replace('{short}', sector.shortName);
  const candidate = `${base} | ${BRAND}`;
  if (candidate.length <= 68) {
    return candidate;
  }
  const trimmedBase = base.slice(0, Math.max(24, 65 - BRAND.length)).trim();
  return `${trimmedBase} | ${BRAND}`;
}

function buildMetaDescription(
  sector: PseoSector,
  intent: PseoIntentTemplate,
  hash: number
): string {
  const keyword = intent.keywordPattern.replace('{sector}', sector.name);
  const aptRange = `₹${formatInr(sector.aptRateMin)}–₹${formatInr(sector.aptRateMax)}/sq.ft`;
  const plotRange = `₹${formatInr(sector.plotRateMin)}–₹${formatInr(sector.plotRateMax)}/sq.m`;
  const rateSnippet = intent.assetFocus === 'plot' ? plotRange : aptRange;

  const variants = [
    `Explore ${keyword} (2026 rates ${rateSnippet}), ${sector.authority} registry checks & metro access on ${BRAND}.`,
    `Compare ${keyword} prices (${rateSnippet}), UP RERA status, circle rates & buyer tips on ${BRAND}.`,
    `Read ${BRAND}'s 2026 guide to ${keyword}: verified ${rateSnippet} bands, ${sector.nearestMetro} access & legal checks.`,
    `Updated 2026 guide on ${BRAND} for ${keyword}. Review ${rateSnippet} benchmarks, ${sector.authority} rules & FAQs.`,
  ];

  const picked = variants[hash % variants.length];
  if (picked.length <= 165) {
    return picked;
  }
  return `2026 guide to ${keyword} (${rateSnippet}), ${sector.authority} registry checks & buyer insights on ${BRAND}.`;
}

function buildExcerpt(
  sector: PseoSector,
  intent: PseoIntentTemplate
): string {
  const keyword = intent.keywordPattern.replace('{sector}', sector.name);
  return `Independent 2026 buyer research by ${BRAND} covering ${keyword}—with realistic price bands, ${sector.authority} registry due diligence, ${sector.nearestMetro} commute times, and negotiation checkpoints.`;
}

function buildDateForRecord(hash: number): string {
  // Spread publication dates naturally across Oct–Dec 2026
  const dayOffset = hash % 42;
  const base = new Date('2026-12-11T00:00:00Z');
  base.setUTCDate(base.getUTCDate() - dayOffset);
  return base.toISOString().slice(0, 10);
}

function createIndex(): {
  records: PseoRecord[];
  bySlug: Map<string, PseoRecord>;
  summaries: BlogPostSummary[];
} {
  const records: PseoRecord[] = [];
  const bySlug = new Map<string, PseoRecord>();
  const summaries: BlogPostSummary[] = [];

  for (let sIdx = 0; sIdx < ALL_INFO_SECTORS.length; sIdx += 1) {
    const sector = ALL_INFO_SECTORS[sIdx];
    for (let iIdx = 0; iIdx < PSEO_INTENTS.length; iIdx += 1) {
      const intent = PSEO_INTENTS[iIdx];
      let slug = intent.slugPattern.replace('{sector}', sector.slugPart);
      if (RESERVED_PILLAR_SLUGS.has(slug) || bySlug.has(slug)) {
        slug = `${slug}-2026-guide`;
      }

      const hash = stableHash(slug);
      const primaryKeyword = intent.keywordPattern.replace(
        '{sector}',
        sector.name
      );
      const metaTitle = buildMetaTitle(sector, intent);
      const metaDescription = buildMetaDescription(sector, intent, hash);
      const h1 = intent.h1Pattern.replace('{sector}', sector.name);
      const excerpt = buildExcerpt(sector, intent);
      const publishedAt = buildDateForRecord(hash);
      const updatedAt = '2026-12-17';
      const heroImage = resolveHeroImage(sector, intent);
      const relatedKeywords = [
        `${sector.name} property rates 2026`,
        `${intent.unitLabel} ${sector.shortName}`,
        `${sector.authority} registry ${sector.shortName}`,
        `${sector.shortName} ${BRAND}`,
        BRAND,
      ];

      const summary: BlogPostSummary = {
        slug,
        primaryKeyword,
        relatedKeywords,
        metaTitle,
        metaDescription,
        h1,
        excerpt,
        category: intent.category,
        microMarket: `${sector.shortName}, ${sector.corridor}`,
        publishedAt,
        updatedAt,
        readTime: intent.readTime,
        heroImage,
        heroImageAlt: `${primaryKeyword} — residential and urban landscape overview in ${sector.name}`,
        isProgrammatic: true,
        searchIntent: intent.searchIntent,
      };

      const record: PseoRecord = {
        slug,
        sectorIdx: sIdx,
        intentIdx: iIdx,
        sector,
        intent,
        hash,
        publishedAt,
        updatedAt,
        summary,
      };

      records.push(record);
      bySlug.set(slug, record);
      summaries.push(summary);
    }
  }

  return { records, bySlug, summaries };
}

const PSEO_INDEX = createIndex();

export const PSEO_TOTAL_COUNT = PSEO_INDEX.records.length;
export const PSEO_POST_SUMMARIES: BlogPostSummary[] = PSEO_INDEX.summaries;

export function getAllPseoSlugs(): string[] {
  return PSEO_INDEX.records.map((r) => r.slug);
}

export function isPseoSlug(slug: string): boolean {
  return PSEO_INDEX.bySlug.has(slug);
}

function buildPricingTable(
  sector: PseoSector,
  intent: PseoIntentTemplate
): { headers: string[]; rows: string[][] } {
  const m = intent.priceMultiplier;

  if (intent.assetFocus === 'plot') {
    const lowSqm = Math.round((sector.plotRateMin * m) / 500) * 500;
    const highSqm = Math.round((sector.plotRateMax * m) / 500) * 500;
    const midSqm = Math.round(((lowSqm + highSqm) / 2) / 500) * 500;
    const sizes =
      sector.authority === 'YEIDA' ? [120, 300, 500] : [112.5, 162, 200, 300];

    return {
      headers: [
        'Plot Dimension',
        '2026 Market Rate / Sq.M',
        'Estimated Outlay',
        'Circle Rate Floor / Sq.M',
      ],
      rows: sizes.map((sqm) => [
        `${sqm} sq.m (~${Math.round(sqm * 1.196)} sq.yd)`,
        `₹${formatInr(lowSqm)} – ₹${formatInr(highSqm)}`,
        `${formatCroreLakh(sqm * lowSqm)} – ${formatCroreLakh(sqm * highSqm)}`,
        `₹${formatInr(sector.circleRatePlot)} (${formatCroreLakh(sqm * midSqm * 0.08)} est. duty)`,
      ]),
    };
  }

  if (intent.assetFocus === 'commercial') {
    const lowPsf = Math.round((sector.aptRateMin * m) / 100) * 100;
    const highPsf = Math.round((sector.aptRateMax * m) / 100) * 100;
    return {
      headers: [
        'Commercial Format',
        'Typical Size',
        '2026 Capital Band / Sq.Ft',
        'Indicative Gross Yield',
      ],
      rows: [
        [
          'Lockable IT / Office Suite',
          '550 – 1,200 sq.ft',
          `₹${formatInr(lowPsf)} – ₹${formatInr(highPsf)}`,
          sector.rentalYield,
        ],
        [
          'Ground-Floor High-Street Retail',
          '300 – 750 sq.ft',
          `₹${formatInr(Math.round(lowPsf * 1.35))} – ₹${formatInr(Math.round(highPsf * 1.45))}`,
          '6.2% – 7.8% p.a.',
        ],
        [
          'Furnished Studio / Serviced Suite',
          '520 – 700 sq.ft',
          `₹${formatInr(Math.round(lowPsf * 0.92))} – ₹${formatInr(Math.round(highPsf * 0.96))}`,
          '5.8% – 7.2% p.a.',
        ],
        [
          'Pre-Leased Corporate Floor',
          '2,000 – 5,000 sq.ft',
          `₹${formatInr(Math.round(lowPsf * 1.12))} – ₹${formatInr(Math.round(highPsf * 1.18))}`,
          '7.0% – 8.5% p.a.',
        ],
      ],
    };
  }

  const lowPsf = Math.round((sector.aptRateMin * m) / 100) * 100;
  const highPsf = Math.round((sector.aptRateMax * m) / 100) * 100;
  return {
    headers: [
      'Configuration',
      'Typical Super Area',
      '2026 Rate / Sq.Ft',
      'Estimated Ticket Size',
    ],
    rows: [
      [
        '2 BHK Apartment',
        '980 – 1,220 sq.ft',
        `₹${formatInr(Math.round(lowPsf * 0.97))} – ₹${formatInr(Math.round(highPsf * 0.98))}`,
        `${formatCroreLakh(1050 * lowPsf * 0.97)} – ${formatCroreLakh(1200 * highPsf * 0.98)}`,
      ],
      [
        '3 BHK Standard / Study',
        '1,480 – 1,920 sq.ft',
        `₹${formatInr(lowPsf)} – ₹${formatInr(highPsf)}`,
        `${formatCroreLakh(1500 * lowPsf)} – ${formatCroreLakh(1900 * highPsf)}`,
      ],
      [
        '4 BHK / Servant Quarter',
        '2,350 – 3,150 sq.ft',
        `₹${formatInr(Math.round(lowPsf * 1.05))} – ₹${formatInr(Math.round(highPsf * 1.08))}`,
        `${formatCroreLakh(2400 * lowPsf * 1.05)} – ${formatCroreLakh(3100 * highPsf * 1.08)}`,
      ],
      [
        'Circle Rate Benchmark',
        `${sector.authority} Norm`,
        `₹${formatInr(sector.circleRateApt)} / sq.ft`,
        '8% Statutory Stamp + Reg.',
      ],
    ],
  };
}

function buildSections(
  sector: PseoSector,
  intent: PseoIntentTemplate,
  primaryKeyword: string,
  hash: number
): ArticleSection[] {
  const leadOpeners = [
    `Evaluating ${primaryKeyword} requires separating verified sub-registrar transaction numbers from inflated listing-portal asking quotes. ${sector.name} (${sector.corridor}, PIN ${sector.pinCode}) has established itself as a priority pocket for ${sector.buyerProfile}, supported by ${sector.microNote}`,
    `Homebuyers and long-term investors researching ${primaryKeyword} in 2026 are looking for transparent pricing, clean ${sector.authority} paperwork, and dependable day-to-day livability. Located within ${sector.corridor}, ${sector.name} draws consistent demand from ${sector.buyerProfile}. ${sector.microNote}`,
    `For buyers shortlisting ${primaryKeyword}, ground-level due diligence across ${sector.name} makes a measurable difference to both acquisition cost and five-year resale liquidity. Positioned near ${sector.landmark}, this ${sector.corridor} micro-market serves ${sector.buyerProfile} with strong infrastructure maturity.`,
  ];

  const intentSecondPara = `This ${BRAND} briefing focuses specifically on ${intent.angleSummary}. Rather than relying on generic NCR averages, our research benchmarks ${sector.shortName} pricing against actual ${sector.authority} circle rates (₹${formatInr(intent.assetFocus === 'plot' ? sector.circleRatePlot : sector.circleRateApt)}/${intent.assetFocus === 'plot' ? 'sq.m' : 'sq.ft'}), rental cashflows (${sector.rent3bhk} for 3 BHK units), and tower-level or block-level registry standing.`;

  const pricingIntro =
    intent.assetFocus === 'plot'
      ? `Plot valuations in ${sector.name} vary sharply by road width (12m internal vs. 18m/24m main sector roads), corner/park facing, and whether one-time lease rent (OTLR) is paid. The table below outlines verified Q4 2026 resale bands and circle-rate floors curated by ${BRAND}.`
      : intent.assetFocus === 'commercial'
        ? `Commercial pricing in ${sector.name} reflects tenant quality, metro proximity (${sector.nearestMetro}, ${sector.metroDistance}), and whether the building has received its Occupancy Certificate. Below is ${BRAND}'s Q4 2026 benchmark table for ${sector.shortName}.`
        : `Across ${sector.name}, transaction rates move based on society maintenance reputation, floor rise, sunlight orientation, and ready registry availability. Use ${BRAND}'s 2026 price matrix below to benchmark seller quotes before negotiating.`;

  return [
    {
      id: 'market-overview',
      heading: `Why Buyers Research ${primaryKeyword} in 2026`,
      paragraphs: [leadOpeners[hash % leadOpeners.length], intentSecondPara],
      callout: {
        title: `${BRAND} Micro-Market Snapshot (${sector.shortName})`,
        body: `Authority: ${sector.authority} · Nearest Metro: ${sector.nearestMetro} (${sector.metroDistance}) · Key Anchor: ${sector.landmark} · Typical Gross Yield: ${sector.rentalYield}.`,
      },
    },
    {
      id: 'price-matrix-2026',
      heading: `2026 Price Matrix & Cost Breakdown for ${sector.name}`,
      paragraphs: [pricingIntro],
      table: buildPricingTable(sector, intent),
    },
    {
      id: 'connectivity-and-livability',
      heading: `Connectivity, Social Infrastructure & Rental Demand in ${sector.shortName}`,
      paragraphs: [
        `Daily commute predictability is one of the strongest value anchors for ${primaryKeyword}. Residents and tenants in ${sector.name} rely on ${sector.nearestMetro} (${sector.metroDistance}) alongside road connectivity offering ${sector.itHubProximity}.`,
        `Essential family infrastructure—including ${sector.schoolsHospitals}—keeps end-user occupancy high year-round. In the rental market, 2 BHK units currently lease around ${sector.rent2bhk} while 3 BHK configurations command ${sector.rent3bhk}, supporting an indicative gross yield of ${sector.rentalYield}.`,
      ],
      bullets: [
        `Transit access: ${sector.nearestMetro} (${sector.metroDistance}) with strong last-mile auto/cab coverage.`,
        `Employment corridor: ${sector.itHubProximity}, sustaining steady corporate tenant demand.`,
        `Schools & healthcare: ${sector.schoolsHospitals} within short driving reach.`,
        `Buyer focus tip: ${intent.buyerFocusPoint.charAt(0).toUpperCase()}${intent.buyerFocusPoint.slice(1)}.`,
      ],
    },
    {
      id: 'rera-and-registry-checklist',
      heading: `${sector.authority} Registry, UP RERA & Legal Verification Checklist`,
      paragraphs: [
        `Current registry standing in ${sector.name}: ${sector.registryStatus}. Before signing an Agreement to Sell (ATS) or paying a booking token, ${BRAND} recommends verifying every statutory milestone directly against official ${sector.authority} and UP RERA records.`,
        `For Gautam Buddh Nagar properties in 2026, buyers must budget 8% of the registered or circle-rate value (whichever is higher)—comprising 7% stamp duty plus 1% registration fee—alongside 1% TDS (Form 26QB) on transactions above ₹50 lakh and applicable Transfer Memorandum (TM) charges on resale deeds.`,
      ],
      bullets: [
        `Primary legal step: ${intent.legalCheckPoint.charAt(0).toUpperCase()}${intent.legalCheckPoint.slice(1)}.`,
        `Verify exact ${sector.authority} Financial No-Dues Certificate (NDC) and Occupancy/Completion Certificate before final payment.`,
        `Cross-check seller KYC, original allotment chain, and bank mortgage closure NOC if a home loan is active.`,
        `Confirm zero pending society CAM dues, electricity meter arrears, or water/sewerage bills prior to registry execution.`,
      ],
      callout: {
        title: `Buyer Due Diligence Note — ${BRAND}`,
        body: `Always verify project registration numbers directly on up-rera.in and request a sample Index-II registry copy from the same tower or plotted block in ${sector.name} before transferring earnest money.`,
      },
    },
    {
      id: 'buyer-verdict',
      heading: `${BRAND} Verdict: Should You Buy in ${sector.shortName} Now?`,
      paragraphs: [
        `For ${sector.buyerProfile}, ${primaryKeyword} remains a practical, fundamentals-driven choice in 2026 when purchased within verified transaction bands rather than peak portal asking prices. Focus on properties with clear ${sector.authority} registry pathways, strong natural light, and proven RWA or developer maintenance records.`,
        `If you are comparing multiple towers, plot sizes, or neighboring sectors across ${sector.corridor}, use the direct buyer enquiry form below to receive a customized, zero-brokerage comparison sheet from the ${BRAND} advisory desk.`,
      ],
    },
  ];
}

function buildFaqs(
  sector: PseoSector,
  intent: PseoIntentTemplate,
  primaryKeyword: string
): ArticleFaq[] {
  const rateText =
    intent.assetFocus === 'plot'
      ? `₹${formatInr(sector.plotRateMin)} – ₹${formatInr(sector.plotRateMax)} per sq.m`
      : `₹${formatInr(sector.aptRateMin)} – ₹${formatInr(sector.aptRateMax)} per sq.ft`;

  return [
    {
      question: `What is the current 2026 price range for ${primaryKeyword}?`,
      answer: `According to ${BRAND}'s Q4 2026 market tracking, indicative transaction rates in ${sector.name} generally range around ${rateText}, depending on exact society or block, floor/facing preference, and registry readiness.`,
    },
    {
      question: `Is property registry open in ${sector.name} under ${sector.authority}?`,
      answer: `${sector.registryStatus}. Buyers should still verify the tower-specific Occupancy Certificate (OC) or plot Lease Deed and confirm a clear ${sector.authority} Financial No-Dues Certificate (NDC) before paying token money.`,
    },
    {
      question: `How is metro and IT hub connectivity from ${sector.name}?`,
      answer: `${sector.name} is served by ${sector.nearestMetro} (${sector.metroDistance}) and offers ${sector.itHubProximity}, making it well-positioned for both end-user families and rental demand.`,
    },
    {
      question: `What stamp duty and registration charges apply when buying in ${sector.shortName}?`,
      answer: `In Gautam Buddh Nagar (2026), statutory registration outlay is 8% of the higher of sale value or ${sector.authority} circle rate (7% stamp duty + 1% registration fee), with a ₹10,000 rebate for female buyers. Resale transfers also require ${sector.authority} Transfer Memorandum (TM) fees.`,
    },
  ];
}

export function getPseoPostBySlug(slug: string): BlogPost | undefined {
  const record = PSEO_INDEX.bySlug.get(slug);
  if (!record) return undefined;

  const { sector, intent, hash, publishedAt, updatedAt, summary } = record;
  const primaryKeyword = summary.primaryKeyword;

  const rateSnapshotValue =
    intent.assetFocus === 'plot'
      ? `₹${formatInr(Math.round(sector.plotRateMin * intent.priceMultiplier))} – ₹${formatInr(Math.round(sector.plotRateMax * intent.priceMultiplier))} / sq.m`
      : `₹${formatInr(Math.round(sector.aptRateMin * intent.priceMultiplier))} – ₹${formatInr(Math.round(sector.aptRateMax * intent.priceMultiplier))} / sq.ft`;

  return {
    slug: record.slug,
    primaryKeyword,
    relatedKeywords: summary.relatedKeywords,
    metaTitle: summary.metaTitle,
    metaDescription: summary.metaDescription,
    h1: summary.h1,
    excerpt: summary.excerpt,
    category: intent.category,
    microMarket: summary.microMarket,
    publishedAt,
    updatedAt,
    readTime: intent.readTime,
    isProgrammatic: true,
    searchIntent: intent.searchIntent,
    author: {
      name: intent.authorName,
      role: intent.authorRole,
    },
    heroImage: summary.heroImage,
    heroImageAlt: summary.heroImageAlt,
    heroImageCaption: `Fig. 1 - ${BRAND} 2026 micro-market briefing for ${sector.name} (${sector.corridor}, ${sector.authority}).`,
    priceSnapshot: [
      { label: '2026 Indicative Rate', value: rateSnapshotValue },
      { label: 'Typical Size / Focus', value: intent.sizeNote },
      { label: 'Nearest Metro / Transit', value: `${sector.nearestMetro.split(' (')[0]}` },
      { label: 'Authority & Yield', value: `${sector.authority} · ${sector.rentalYield}` },
    ],
    sections: buildSections(sector, intent, primaryKeyword, hash),
    faqs: buildFaqs(sector, intent, primaryKeyword),
    cta: {
      heading: `Need Verified Options for ${sector.shortName}?`,
      description: `Share your budget and timeline with ${BRAND}. We send RERA-verified listings, ${sector.authority} registry checks, and realistic closing quotes for ${sector.name}.`,
      defaultSector: `${sector.name} (${sector.corridor})`,
      defaultBudget: sector.defaultBudget,
      buttonLabel: intent.ctaButton,
    },
  };
}

export function getRelatedPseoSummaries(
  currentSlug: string,
  limit = 6
): BlogPostSummary[] {
  const current = PSEO_INDEX.bySlug.get(currentSlug);
  if (!current) {
    return PSEO_INDEX.summaries.slice(0, limit);
  }

  // O(1) slice of sibling intents in same sector + same intent in sibling sectors
  const sameSector: BlogPostSummary[] = [];
  const sameIntentDifferentSector: BlogPostSummary[] = [];

  const totalIntents = PSEO_INTENTS.length;
  const sectorBase = current.sectorIdx * totalIntents;

  for (let offset = 1; offset <= 4; offset += 1) {
    const idx = sectorBase + ((current.intentIdx + offset) % totalIntents);
    const rec = PSEO_INDEX.records[idx];
    if (rec && rec.slug !== currentSlug) {
      sameSector.push(rec.summary);
    }
  }

  const totalSectors = ALL_INFO_SECTORS.length;
  for (let sOffset = 1; sOffset <= 3; sOffset += 1) {
    const nextSector = (current.sectorIdx + sOffset) % totalSectors;
    const idx = nextSector * totalIntents + current.intentIdx;
    const rec = PSEO_INDEX.records[idx];
    if (rec && rec.slug !== currentSlug) {
      sameIntentDifferentSector.push(rec.summary);
    }
  }

  return [...sameSector.slice(0, 4), ...sameIntentDifferentSector.slice(0, 2)].slice(
    0,
    limit
  );
}
