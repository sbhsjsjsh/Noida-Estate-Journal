export interface SectorProfile {
  id: string;
  name: string;
  corridor: string;
  propertyTypes: string;
  avgRateSqFt: string;
  threeYearGrowth: string;
  metroAccess: string;
  buyerFit: string;
  relatedGuideSlug: string;
}

export interface MarketRateRow {
  sector: string;
  corridor: string;
  segment: 'Luxury' | 'Mid-Segment' | 'Plots' | 'Commercial';
  avgRate: string;
  rentalYield: string;
  yoyChange: string;
  registryStatus: string;
}

export const NOIDA_SECTORS: SectorProfile[] = [
  {
    id: 'sector-150',
    name: 'Sector 150',
    corridor: 'Noida Expressway South',
    propertyTypes: 'Low-density 3 & 4 BHK Luxury Flats',
    avgRateSqFt: '₹12,800 – ₹16,500',
    threeYearGrowth: '+54%',
    metroAccess: 'Sector 148 (Aqua Line · 8 min)',
    buyerFit: 'Upgrading families & long-term luxury end-users',
    relatedGuideSlug: 'luxury-flats-noida-expressway-sector-150-buyers-guide',
  },
  {
    id: 'sector-128-107',
    name: 'Sector 128 & 107',
    corridor: 'Noida Expressway North',
    propertyTypes: 'Ultra-Luxury Golf & Park-Facing Residences',
    avgRateSqFt: '₹15,000 – ₹22,000',
    threeYearGrowth: '+48%',
    metroAccess: 'Okhla Bird Sanctuary & Sector 76 (12–15 min)',
    buyerFit: 'South Delhi commuters & corporate leadership',
    relatedGuideSlug: 'luxury-flats-noida-expressway-sector-150-buyers-guide',
  },
  {
    id: 'greater-noida-west',
    name: 'Greater Noida West (Sector 1, 4, 10, Techzone 4)',
    corridor: 'Noida Extension',
    propertyTypes: 'Ready-to-Move 2, 3 & 4 BHK Family Flats',
    avgRateSqFt: '₹7,400 – ₹10,200',
    threeYearGrowth: '+46%',
    metroAccess: 'Sector 51/52 (Proposed Aqua Line Extension)',
    buyerFit: 'First-time families & zero-GST resale buyers',
    relatedGuideSlug: 'ready-to-move-3-bhk-flats-in-noida-extension',
  },
  {
    id: 'yeida-18-20',
    name: 'YEIDA Sectors 18, 20 & 22D',
    corridor: 'Yamuna Expressway (Jewar Belt)',
    propertyTypes: 'Authority Residential Plots (120 – 1,000 sq.m)',
    avgRateSqFt: '₹62,000 – ₹92,000 / sq.m',
    threeYearGrowth: '+72%',
    metroAccess: 'Expressway Access + Proposed RRTS Link',
    buyerFit: 'Long-horizon land investors & NRI buyers',
    relatedGuideSlug: 'yamuna-expressway-residential-plots-near-jewar-airport',
  },
  {
    id: 'sector-62-142',
    name: 'Sector 62 & Sector 142',
    corridor: 'IT / Commercial Hubs',
    propertyTypes: 'Grade-A Lockable Offices & IT Park Floorplates',
    avgRateSqFt: '₹9,500 – ₹15,200',
    threeYearGrowth: '+34%',
    metroAccess: 'Noida Electronic City & Sector 142 Metro',
    buyerFit: 'Yield-focused commercial investors & SMEs',
    relatedGuideSlug: 'commercial-office-space-sector-62-and-sector-142-noida',
  },
  {
    id: 'central-noida-75-79',
    name: 'Central Noida (Sectors 74 – 79)',
    corridor: 'Central Noida Sports & Residential Belt',
    propertyTypes: 'Established Ready 3 & 4 BHK High-Rises',
    avgRateSqFt: '₹11,200 – ₹14,800',
    threeYearGrowth: '+41%',
    metroAccess: 'Sector 76 & Sector 50 (Aqua Line · Walkable)',
    buyerFit: 'Metro-dependent families seeking central access',
    relatedGuideSlug: 'up-rera-verification-and-registry-checklist-noida-homebuyers',
  },
];

export const MARKET_RATE_ROWS: MarketRateRow[] = [
  {
    sector: 'Sector 44 & 94',
    corridor: 'Delhi Border / Expressway Entry',
    segment: 'Luxury',
    avgRate: '₹21,500 – ₹28,000 / sq.ft',
    rentalYield: '3.1%',
    yoyChange: '+16.2%',
    registryStatus: 'Active (Select Towers)',
  },
  {
    sector: 'Sector 128',
    corridor: 'Noida Expressway North',
    segment: 'Luxury',
    avgRate: '₹16,200 – ₹22,000 / sq.ft',
    rentalYield: '3.3%',
    yoyChange: '+14.8%',
    registryStatus: 'Active (OC Towers)',
  },
  {
    sector: 'Sector 150',
    corridor: 'Noida Expressway South',
    segment: 'Luxury',
    avgRate: '₹12,800 – ₹16,500 / sq.ft',
    rentalYield: '3.4%',
    yoyChange: '+15.4%',
    registryStatus: 'Project-Specific NDC',
  },
  {
    sector: 'Sector 75 – 79',
    corridor: 'Central Noida',
    segment: 'Mid-Segment',
    avgRate: '₹11,200 – ₹14,800 / sq.ft',
    rentalYield: '3.7%',
    yoyChange: '+11.5%',
    registryStatus: 'Widely Registered',
  },
  {
    sector: 'Gaur City 1 & 2',
    corridor: 'Greater Noida West',
    segment: 'Mid-Segment',
    avgRate: '₹8,200 – ₹9,600 / sq.ft',
    rentalYield: '4.1%',
    yoyChange: '+13.1%',
    registryStatus: 'Widely Registered',
  },
  {
    sector: 'Sector 1 & Techzone 4',
    corridor: 'Greater Noida West',
    segment: 'Mid-Segment',
    avgRate: '₹7,400 – ₹9,400 / sq.ft',
    rentalYield: '3.9%',
    yoyChange: '+12.4%',
    registryStatus: 'Active (OC Societies)',
  },
  {
    sector: 'YEIDA Sector 18 & 20',
    corridor: 'Yamuna Expressway',
    segment: 'Plots',
    avgRate: '₹62,000 – ₹88,000 / sq.m',
    rentalYield: 'Capital Play',
    yoyChange: '+21.5%',
    registryStatus: 'YEIDA Lease & TM',
  },
  {
    sector: 'YEIDA Sector 22D',
    corridor: 'Yamuna Expressway',
    segment: 'Plots',
    avgRate: '₹72,000 – ₹92,000 / sq.m',
    rentalYield: 'Capital Play',
    yoyChange: '+19.8%',
    registryStatus: 'YEIDA Lease & TM',
  },
  {
    sector: 'Sector 62 IT Hub',
    corridor: 'NH-24 / Blue Line',
    segment: 'Commercial',
    avgRate: '₹9,500 – ₹13,500 / sq.ft',
    rentalYield: '7.4%',
    yoyChange: '+9.2%',
    registryStatus: 'Active Commercial Deeds',
  },
  {
    sector: 'Sector 142 Expressway',
    corridor: 'Noida Expressway',
    segment: 'Commercial',
    avgRate: '₹10,800 – ₹15,200 / sq.ft',
    rentalYield: '7.9%',
    yoyChange: '+10.6%',
    registryStatus: 'Active Commercial Deeds',
  },
];
