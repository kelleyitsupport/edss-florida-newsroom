export const NEWSLETTER_REGIONS = [
  'All Florida',
  'Central Florida',
  'North Florida & First Coast',
  'Tampa Bay & Gulf Coast',
  'South Florida',
  'Panhandle',
] as const;

export type NewsletterRegion = (typeof NEWSLETTER_REGIONS)[number];

export const FILTER_REGIONS = [
  'All Florida',
  'Central Florida',
  'North Florida & First Coast',
  'Tampa Bay & Gulf Coast',
  'South Florida',
  'Panhandle',
] as const;

const COUNTY_REGIONS: Record<string, NewsletterRegion> = {
  alachua: 'North Florida & First Coast',
  baker: 'North Florida & First Coast',
  bradford: 'North Florida & First Coast',
  clay: 'North Florida & First Coast',
  columbia: 'North Florida & First Coast',
  dixie: 'North Florida & First Coast',
  duval: 'North Florida & First Coast',
  flagler: 'North Florida & First Coast',
  gilchrist: 'North Florida & First Coast',
  hamilton: 'North Florida & First Coast',
  lafayette: 'North Florida & First Coast',
  levy: 'North Florida & First Coast',
  madison: 'North Florida & First Coast',
  marion: 'Central Florida',
  nassau: 'North Florida & First Coast',
  putnam: 'North Florida & First Coast',
  'st johns': 'North Florida & First Coast',
  'saint johns': 'North Florida & First Coast',
  suwannee: 'North Florida & First Coast',
  taylor: 'North Florida & First Coast',
  union: 'North Florida & First Coast',
  bakercounty: 'North Florida & First Coast',
  leon: 'North Florida & First Coast',
  gadsden: 'Panhandle',
  jefferson: 'North Florida & First Coast',
  wakulla: 'Panhandle',
  franklin: 'Panhandle',
  liberty: 'Panhandle',
  gulf: 'Panhandle',
  calhoun: 'Panhandle',
  jackson: 'Panhandle',
  holmes: 'Panhandle',
  washington: 'Panhandle',
  bay: 'Panhandle',
  walton: 'Panhandle',
  okaloosa: 'Panhandle',
  'santa rosa': 'Panhandle',
  escambia: 'Panhandle',
  citrus: 'Central Florida',
  hernando: 'Tampa Bay & Gulf Coast',
  lake: 'Central Florida',
  orange: 'Central Florida',
  osceola: 'Central Florida',
  seminole: 'Central Florida',
  sumter: 'Central Florida',
  volusia: 'Central Florida',
  brevard: 'Central Florida',
  polk: 'Central Florida',
  hillsborough: 'Tampa Bay & Gulf Coast',
  pinellas: 'Tampa Bay & Gulf Coast',
  pasco: 'Tampa Bay & Gulf Coast',
  manatee: 'Tampa Bay & Gulf Coast',
  sarasota: 'Tampa Bay & Gulf Coast',
  desoto: 'Tampa Bay & Gulf Coast',
  hardee: 'Central Florida',
  highlands: 'Central Florida',
  charlotte: 'Tampa Bay & Gulf Coast',
  lee: 'Tampa Bay & Gulf Coast',
  collier: 'Tampa Bay & Gulf Coast',
  hendry: 'South Florida',
  glades: 'South Florida',
  'miami-dade': 'South Florida',
  'miami dade': 'South Florida',
  broward: 'South Florida',
  'palm beach': 'South Florida',
  martin: 'South Florida',
  'st lucie': 'South Florida',
  'saint lucie': 'South Florida',
  okeechobee: 'South Florida',
  monroe: 'South Florida',
  indianriver: 'South Florida',
  'indian river': 'South Florida',
};

const CITY_REGIONS: Record<string, NewsletterRegion> = {
  ocala: 'Central Florida',
  lakeland: 'Central Florida',
  oviedo: 'Central Florida',
  orlando: 'Central Florida',
  maitland: 'Central Florida',
  longwood: 'Central Florida',
  'winter garden': 'Central Florida',
  'winter haven': 'Central Florida',
  cocoa: 'Central Florida',
  jacksonville: 'North Florida & First Coast',
  'jacksonville beach': 'North Florida & First Coast',
  'st augustine': 'North Florida & First Coast',
  'saint augustine': 'North Florida & First Coast',
  alachua: 'North Florida & First Coast',
  'st petersburg': 'Tampa Bay & Gulf Coast',
  'st pete beach': 'Tampa Bay & Gulf Coast',
  'saint petersburg': 'Tampa Bay & Gulf Coast',
  tampa: 'Tampa Bay & Gulf Coast',
  'ybor city': 'Tampa Bay & Gulf Coast',
  'safety harbor': 'Tampa Bay & Gulf Coast',
  sarasota: 'Tampa Bay & Gulf Coast',
  'fort myers': 'Tampa Bay & Gulf Coast',
  naples: 'Tampa Bay & Gulf Coast',
  'west palm beach': 'South Florida',
  'palmetto bay': 'South Florida',
  miami: 'South Florida',
};

function normalizePlace(value: string) {
  return value
    .toLowerCase()
    .replace(/county|counties/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function regionsForPlace(city: string, county: string): NewsletterRegion[] {
  const found = new Set<NewsletterRegion>();
  const haystack = `${city} ${county}`;
  const tokens = haystack
    .split(/[,;/]| and /i)
    .map((part) => normalizePlace(part))
    .filter(Boolean);

  for (const token of tokens) {
    if (COUNTY_REGIONS[token]) found.add(COUNTY_REGIONS[token]);
    if (CITY_REGIONS[token]) found.add(CITY_REGIONS[token]);
    for (const [name, region] of Object.entries(COUNTY_REGIONS)) {
      if (token.includes(name)) found.add(region);
    }
    for (const [name, region] of Object.entries(CITY_REGIONS)) {
      if (token.includes(name)) found.add(region);
    }
  }

  if (found.size === 0) return ['All Florida'];
  return [...found];
}
