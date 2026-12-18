import type {
  ArticleFaq,
  ArticleSection,
  ArticleTable,
  BlogPost,
  BlogPostSummary,
} from '@/lib/blog-types';
import { EXTRA_INFO_INTENTS } from '@/lib/extra-info-intents';
import { INFO_INTENTS, type InfoIntentTemplate } from '@/lib/info-intents';
import { ALL_INFO_SECTORS } from '@/lib/info-sectors';
import type { PseoSector } from '@/lib/pseo-sectors';
import { SITE_CONFIG } from '@/lib/site-config';

const BRAND = SITE_CONFIG.name; // "Noida Estate Journal"
const ALL_INFO_INTENTS: InfoIntentTemplate[] = [
  ...INFO_INTENTS,
  ...EXTRA_INFO_INTENTS,
];

interface InfoRecord {
  slug: string;
  sectorIdx: number;
  intentIdx: number;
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

function fillTemplate(template: string, sector: PseoSector): string {
  const rate = `₹${formatInr(sector.aptRateMin)}–₹${formatInr(sector.aptRateMax)}/sq.ft`;
  return template
    .replaceAll('{sector}', sector.name)
    .replaceAll('{short}', sector.shortName)
    .replaceAll('{authority}', sector.authority)
    .replaceAll('{metro}', `${sector.nearestMetro} (${sector.metroDistance})`)
    .replaceAll('{pin}', sector.pinCode)
    .replaceAll('{rate}', rate);
}

function resolveInfoHeroImage(
  sector: PseoSector,
  intent: InfoIntentTemplate
): string {
  if (intent.heroImageOverride) return intent.heroImageOverride;
  if (intent.tableFocus === 'legal') {
    return '/images/property_registry_desk_1796716398963.jpg';
  }
  if (intent.tableFocus === 'plot') {
    return sector.corridor === 'Yamuna Expressway (YEIDA)'
      ? '/images/yamuna_expressway_corridor_1796716395054.jpg'
      : '/images/sector_44_east_facing_plot_1796761715633.jpg';
  }
  return sector.heroImage;
}

function buildInfoMetaTitle(
  sector: PseoSector,
  intent: InfoIntentTemplate
): string {
  const base = intent.shortTitlePattern.replaceAll('{short}', sector.shortName);
  const candidate = `${base} | ${BRAND}`;
  if (candidate.length <= 68) return candidate;
  const trimmed = base.slice(0, Math.max(24, 65 - BRAND.length)).trim();
  return `${trimmed} | ${BRAND}`;
}

function buildInfoMetaDescription(
  sector: PseoSector,
  intent: InfoIntentTemplate,
  hash: number
): string {
  const kw = fillTemplate(intent.keywordPattern, sector);
  const variants = [
    `Learn ${kw} on ${BRAND}: step-by-step 2026 guide, ${sector.authority} rules, checklists, costs & verified FAQs.`,
    `Complete 2026 guide to ${kw} by ${BRAND}. Check ${sector.authority} norms, practical steps, red flags & FAQs.`,
    `Read ${BRAND}'s informational guide on ${kw}—covering ${sector.authority} compliance, 2026 rates & buyer checklist.`,
    `Everything about ${kw} explained on ${BRAND}: 2026 rules, ${sector.authority} steps, common mistakes & expert FAQs.`,
  ];
  const picked = variants[hash % variants.length];
  if (picked.length <= 165) return picked;
  return `Step-by-step 2026 guide on ${kw} with ${sector.authority} rules, checklists & FAQs on ${BRAND}.`;
}

function buildDateForInfo(hash: number): string {
  const dayOffset = hash % 60;
  const base = new Date('2026-12-14T00:00:00Z');
  base.setUTCDate(base.getUTCDate() - dayOffset);
  return base.toISOString().slice(0, 10);
}

function createInfoIndex(): {
  records: InfoRecord[];
  bySlug: Map<string, InfoRecord>;
  summaries: BlogPostSummary[];
} {
  const records: InfoRecord[] = [];
  const bySlug = new Map<string, InfoRecord>();
  const summaries: BlogPostSummary[] = [];

  for (let sIdx = 0; sIdx < ALL_INFO_SECTORS.length; sIdx += 1) {
    const sector = ALL_INFO_SECTORS[sIdx];
    for (let iIdx = 0; iIdx < ALL_INFO_INTENTS.length; iIdx += 1) {
      const intent = ALL_INFO_INTENTS[iIdx];
      let slug = intent.slugPattern.replaceAll('{sector}', sector.slugPart);
      if (bySlug.has(slug)) {
        slug = `${slug}-guide`;
      }

      const hash = stableHash(slug);
      const primaryKeyword = fillTemplate(intent.keywordPattern, sector);
      const metaTitle = buildInfoMetaTitle(sector, intent);
      const metaDescription = buildInfoMetaDescription(sector, intent, hash);
      const h1 = fillTemplate(intent.h1Pattern, sector);
      const publishedAt = buildDateForInfo(hash);
      const updatedAt = '2026-12-17';
      const heroImage = resolveInfoHeroImage(sector, intent);

      const summary: BlogPostSummary = {
        slug,
        primaryKeyword,
        relatedKeywords: [
          `${primaryKeyword} 2026`,
          `${sector.shortName} ${intent.cluster.toLowerCase()}`,
          `${sector.authority} rules ${sector.shortName}`,
          `${sector.shortName} ${BRAND}`,
          BRAND,
        ],
        metaTitle,
        metaDescription,
        h1,
        excerpt: `Step-by-step 2026 informational guide by ${BRAND} explaining ${primaryKeyword}—with direct answers, ${sector.authority} checkpoints, cost breakdowns, and People-Also-Ask FAQs.`,
        category: intent.category,
        microMarket: `${sector.shortName}, ${sector.corridor}`,
        publishedAt,
        updatedAt,
        readTime: intent.readTime,
        heroImage,
        heroImageAlt: `${primaryKeyword} — verified Noida real estate guide for ${sector.name}`,
        isProgrammatic: true,
        searchIntent: 'Informational',
      };

      const record: InfoRecord = {
        slug,
        sectorIdx: sIdx,
        intentIdx: iIdx,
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

const INFO_INDEX = createInfoIndex();

export const INFO_TOTAL_COUNT = INFO_INDEX.records.length;
export const INFO_POST_SUMMARIES: BlogPostSummary[] = INFO_INDEX.summaries;

export function getAllInfoSlugs(): string[] {
  return INFO_INDEX.records.map((r) => r.slug);
}

export function isInfoSlug(slug: string): boolean {
  return INFO_INDEX.bySlug.has(slug);
}

function buildInfoTable(
  sector: PseoSector,
  intent: InfoIntentTemplate
): ArticleTable {
  if (intent.tableFocus === 'legal') {
    return {
      headers: [
        'Compliance Checkpoint',
        'Issuing Body / Portal',
        'Typical Timeline',
        'Why It Matters in 2026',
      ],
      rows: [
        [
          'Occupancy / Completion Cert',
          `${sector.authority} Planning Dept`,
          'Pre-Handover',
          'Mandatory prerequisite before legal flat/plot registry',
        ],
        [
          'Financial No-Dues (NDC)',
          `${sector.authority} Accounts`,
          '7 – 21 days',
          'Confirms zero unpaid Authority land premium or lease dues',
        ],
        [
          'UP RERA Project Audit',
          'up-rera.in Portal',
          'Instant online',
          'Reveals phase completion dates, escrow & delay orders',
        ],
        [
          'Sub-Registrar Deed / NEC',
          'IGRSUP (Gautam Buddh Nagar)',
          '3 – 7 working days',
          'Verifies encumbrance-free title & executes 8% registration',
        ],
      ],
    };
  }

  if (intent.tableFocus === 'plot') {
    return {
      headers: [
        'Plot Parameter',
        `${sector.shortName} Benchmark`,
        'Authority Rule / Cost',
        'Buyer Verification Tip',
      ],
      rows: [
        [
          '2026 Plot Market Rate',
          `₹${formatInr(sector.plotRateMin)} – ₹${formatInr(sector.plotRateMax)} / sq.m`,
          `Circle rate: ₹${formatInr(sector.circleRatePlot)} / sq.m`,
          'Varies by 12m/18m/24m road width & corner/park facing',
        ],
        [
          'Permissible FAR & Coverage',
          '~1.80 FAR · 55%–65% Ground',
          `${sector.authority} Building Bylaws`,
          'Confirm mandatory front/rear setbacks before OBPS filing',
        ],
        [
          'One-Time Lease Rent (OTLR)',
          '11× Annual Lease Rent',
          'One-time Authority settlement',
          'Verify original stamped OTLR receipt on resale plots',
        ],
        [
          'Statutory Registration',
          '7% Stamp + 1% Reg. Fee',
          'Plus TM Transfer Fee',
          '₹10,000 stamp rebate applies for female buyers in UP',
        ],
      ],
    };
  }

  if (intent.tableFocus === 'livability') {
    return {
      headers: [
        'Livability Dimension',
        `${sector.name} Ground Reality`,
        '2026 Benchmark',
      ],
      rows: [
        [
          'Nearest Metro Transit',
          sector.nearestMetro,
          `${sector.metroDistance} from sector core`,
        ],
        [
          'Employment Hubs',
          sector.itHubProximity,
          `Gross yield: ${sector.rentalYield}`,
        ],
        [
          'Schools & Healthcare',
          sector.schoolsHospitals,
          `PIN ${sector.pinCode} · ${sector.corridor}`,
        ],
        [
          '2026 Residential Rent',
          `2 BHK: ${sector.rent2bhk}`,
          `3 BHK: ${sector.rent3bhk}`,
        ],
      ],
    };
  }

  return {
    headers: [
      'Cost Component',
      `${sector.shortName} 2026 Range`,
      'Who Pays / Statutory Basis',
    ],
    rows: [
      [
        'Apartment Capital Rate',
        `₹${formatInr(sector.aptRateMin)} – ₹${formatInr(sector.aptRateMax)} / sq.ft`,
        `Circle rate floor: ₹${formatInr(sector.circleRateApt)} / sq.ft`,
      ],
      [
        'Stamp Duty & Registration',
        '8% (7% Stamp + 1% Reg.)',
        'Buyer · Higher of sale value or circle rate',
      ],
      [
        'TDS (Section 194-IA)',
        '1% via Form 26QB (≥ ₹50L)',
        'Deducted by buyer from seller payment',
      ],
      [
        'Authority TM & RWA NOC',
        '₹35,000 – ₹1.5 Lakh (est.)',
        'As agreed in ATS · Mandatory in resale deeds',
      ],
    ],
  };
}

function buildInfoSections(
  sector: PseoSector,
  intent: InfoIntentTemplate,
  primaryKeyword: string
): ArticleSection[] {
  const quickAnswer = fillTemplate(intent.quickAnswerTemplate, sector);
  const steps = intent.steps.map((s) => fillTemplate(s, sector));
  const commonMistake = fillTemplate(intent.commonMistake, sector);
  const keyTakeaway = fillTemplate(intent.keyTakeaway, sector);

  return [
    {
      id: 'quick-answer',
      heading: `Quick Answer: ${primaryKeyword.charAt(0).toUpperCase()}${primaryKeyword.slice(1)}`,
      paragraphs: [
        quickAnswer,
        `Prepared by ${BRAND}'s research desk for ${sector.name} (${sector.corridor}, PIN ${sector.pinCode}), this guide walks homebuyers, tenants, and investors through verified 2026 rules, realistic cost math, and ground-level checks under ${sector.authority} jurisdiction.`,
      ],
      callout: {
        title: `Key Takeaway — ${BRAND} (${sector.shortName})`,
        body: keyTakeaway,
      },
    },
    {
      id: 'step-by-step-guide',
      heading: `Step-by-Step Guide for ${sector.name} Buyers & Residents`,
      paragraphs: [
        `Following a structured sequence eliminates unexpected paperwork delays and hidden expenses in ${sector.name}. Here are the four essential steps verified by ${BRAND} for 2026:`,
      ],
      bullets: steps.map((step, idx) => `Step ${idx + 1}: ${step}`),
    },
    {
      id: 'benchmarks-and-data',
      heading: `2026 Benchmarks, Rules & Cost Matrix for ${sector.shortName}`,
      paragraphs: [
        `Use the factual reference table below to verify official norms, local ${sector.corridor} benchmarks, and statutory costs in ${sector.name} (${sector.registryStatus}).`,
      ],
      table: buildInfoTable(sector, intent),
    },
    {
      id: 'local-context-and-pitfalls',
      heading: `Local Ground Reality & Common Mistakes to Avoid in ${sector.shortName}`,
      paragraphs: [
        `Understanding micro-market context is critical because rules that work in Delhi or Gurugram operate differently under ${sector.authority}. ${sector.name} primarily attracts ${sector.buyerProfile}. ${sector.microNote}`,
        `One recurring mistake buyers make when navigating ${primaryKeyword}: ${commonMistake} Cross-checking official documents and visiting ${sector.landmark} during weekday peak hours protects your decision.`,
      ],
      bullets: [
        `Jurisdiction & Registry: ${sector.registryStatus}.`,
        `Transit Anchor: ${sector.nearestMetro} (${sector.metroDistance}) · ${sector.itHubProximity}.`,
        `Social Ecosystem: ${sector.schoolsHospitals}.`,
        `Common Red Flag: ${commonMistake}`,
      ],
      callout: {
        title: `${BRAND} Independent Verification Reminder`,
        body: `Always verify project registration on up-rera.in and confirm active ${sector.authority} ledger standing for ${sector.name} before transferring any booking token.`,
      },
    },
    {
      id: 'final-summary',
      heading: `Summary & Next Steps on ${BRAND}`,
      paragraphs: [
        `Whether you are comparing ready apartments (₹${formatInr(sector.aptRateMin)}–₹${formatInr(sector.aptRateMax)}/sq.ft), residential plots (₹${formatInr(sector.plotRateMin)}–₹${formatInr(sector.plotRateMax)}/sq.m), or monthly rentals (${sector.rent3bhk} for 3 BHK) in ${sector.name}, clear documentation and realistic local benchmarks give you full confidence.`,
        `Need a personalized verification sheet or zero-brokerage shortlist for ${sector.shortName}? Submit your query below to connect directly with the ${BRAND} advisory team.`,
      ],
    },
  ];
}

function buildInfoFaqs(
  sector: PseoSector,
  intent: InfoIntentTemplate,
  primaryKeyword: string
): ArticleFaq[] {
  const quickAnswer = fillTemplate(intent.quickAnswerTemplate, sector);
  return [
    {
      question: `What should buyers check first regarding ${primaryKeyword}?`,
      answer: quickAnswer,
    },
    {
      question: `Which development authority governs property rules in ${sector.name}?`,
      answer: `${sector.name} falls under ${sector.authority} jurisdiction in Gautam Buddh Nagar (PIN ${sector.pinCode}). Current registry standing: ${sector.registryStatus}.`,
    },
    {
      question: `What are the 2026 property rates and typical rents in ${sector.shortName}?`,
      answer: `On ${BRAND}'s Q4 2026 tracker, apartments in ${sector.name} transact around ₹${formatInr(sector.aptRateMin)}–₹${formatInr(sector.aptRateMax)}/sq.ft, residential plots around ₹${formatInr(sector.plotRateMin)}–₹${formatInr(sector.plotRateMax)}/sq.m, and 3 BHK rents average ${sector.rent3bhk}.`,
    },
    {
      question: `What is the biggest mistake to avoid in ${sector.shortName}?`,
      answer: `${fillTemplate(intent.commonMistake, sector)} ${fillTemplate(intent.keyTakeaway, sector)}`,
    },
  ];
}

export function getInfoPostBySlug(slug: string): BlogPost | undefined {
  const record = INFO_INDEX.bySlug.get(slug);
  if (!record) return undefined;

  const sector = ALL_INFO_SECTORS[record.sectorIdx];
  const intent = ALL_INFO_INTENTS[record.intentIdx];
  const { summary, publishedAt, updatedAt } = record;
  const primaryKeyword = summary.primaryKeyword;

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
    searchIntent: 'Informational',
    author: {
      name: intent.authorName,
      role: intent.authorRole,
    },
    heroImage: summary.heroImage,
    heroImageAlt: summary.heroImageAlt,
    heroImageCaption: `Fig. 1 - ${BRAND} 2026 informational guide for ${sector.name} (${sector.authority} · ${sector.corridor}).`,
    priceSnapshot: [
      { label: 'Topic Focus', value: intent.cluster },
      {
        label: '2026 Sector Rate',
        value: `₹${formatInr(sector.aptRateMin)} – ₹${formatInr(sector.aptRateMax)} / sq.ft`,
      },
      { label: 'Governing Authority', value: sector.authority },
      { label: 'Nearest Metro', value: sector.nearestMetro.split(' (')[0] },
    ],
    sections: buildInfoSections(sector, intent, primaryKeyword),
    faqs: buildInfoFaqs(sector, intent, primaryKeyword),
    cta: {
      heading: `Have a Question About ${sector.shortName}?`,
      description: `Share your sector, society name, or plot requirement with ${BRAND} to receive a verified 2026 RERA, registry, and pricing brief.`,
      defaultSector: `${sector.name} (${sector.corridor})`,
      defaultBudget: sector.defaultBudget,
      buttonLabel: intent.ctaButton,
    },
  };
}

export function getRelatedInfoSummaries(
  currentSlug: string,
  limit = 6
): BlogPostSummary[] {
  const current = INFO_INDEX.bySlug.get(currentSlug);
  if (!current) {
    return INFO_INDEX.summaries.slice(0, limit);
  }

  const sameSector: BlogPostSummary[] = [];
  const sameIntent: BlogPostSummary[] = [];

  const totalIntents = ALL_INFO_INTENTS.length;
  const sectorBase = current.sectorIdx * totalIntents;

  // O(1) slice of sibling informational guides in the exact same sector
  for (let offset = 1; offset <= 4; offset += 1) {
    const idx = sectorBase + ((current.intentIdx + offset) % totalIntents);
    const rec = INFO_INDEX.records[idx];
    if (rec && rec.slug !== currentSlug) {
      sameSector.push(rec.summary);
    }
  }

  // O(1) sibling sectors for the same informational topic for cross-sector crawl discovery
  const totalSectors = ALL_INFO_SECTORS.length;
  for (let sOffset = 1; sOffset <= 3; sOffset += 1) {
    const nextSector = (current.sectorIdx + sOffset) % totalSectors;
    const idx = nextSector * totalIntents + current.intentIdx;
    const rec = INFO_INDEX.records[idx];
    if (rec && rec.slug !== currentSlug) {
      sameIntent.push(rec.summary);
    }
  }

  return [...sameSector.slice(0, 4), ...sameIntent.slice(0, 2)].slice(0, limit);
}
