export const SITE_CONFIG = {
  name: 'Noida Estate Journal',
  shortName: 'NEJ',
  alternateNames: [
    'NEJ',
    'Noida Estate Journal India',
    'NoidaEstateJournal',
  ],
  tagline: 'Independent Property Research & Buyer Advisory for Noida NCR',
  /**
   * Production domain used automatically by /robots.txt, /sitemap.xml,
   * canonical tags, OpenGraph URLs, and Schema.org JSON-LD.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://noida-estate-journal.vercel.app'
  ).replace(/\/+$/, ''),
  description:
    'In-depth Noida real estate guides, sector-wise property rates, UP RERA verification checklists, and direct buyer advisory across Noida Expressway, Greater Noida West, and Yamuna Expressway.',
  email: 'advisory@noidaestatejournal.com',
  phoneDisplay: '+91 98110 42780',
  phoneHref: '+919811042780',
  officeAddress: 'Tower B, Sector 125, Noida Expressway, Uttar Pradesh 201313',
  reraNotice:
    'Independent real estate research & channel advisory desk. Always verify project registration on up-rera.in before booking.',
} as const;

export function getCanonicalUrl(path = ''): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (normalizedPath === '/') {
    return `${SITE_CONFIG.url}/`;
  }
  return `${SITE_CONFIG.url}${normalizedPath}`;
}
