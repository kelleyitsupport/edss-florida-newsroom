export const CATEGORY_NAMES = [
  'The Florida Market Report',
  'Meet Your Maker',
  'Meet Your Market',
  'Around Florida This Weekend',
  'The Local Scoop',
  'Worth the Trip',
  'Market Insider',
] as const;

export type CategoryName = (typeof CATEGORY_NAMES)[number];

export const CATEGORIES = [
  {
    name: 'The Florida Market Report',
    slug: 'the-florida-market-report',
    short: 'Market Report',
    description:
      'Statewide notes on farmers markets, seasonal produce, and the public facts that help shoppers plan a visit.',
  },
  {
    name: 'Meet Your Maker',
    slug: 'meet-your-maker',
    short: 'Makers',
    description:
      'Profiles of Florida growers, bakers, craftspeople, and other independent vendors, reported from verified sources.',
  },
  {
    name: 'Meet Your Market',
    slug: 'meet-your-market',
    short: 'Markets',
    description:
      'Portraits of individual Florida markets: who runs them, where they gather, and how a first visit works.',
  },
  {
    name: 'Around Florida This Weekend',
    slug: 'around-florida-this-weekend',
    short: 'This Weekend',
    description:
      'A weekend listing of confirmed markets and community events, published only after dates and hours are checked.',
  },
  {
    name: 'The Local Scoop',
    slug: 'the-local-scoop',
    short: 'Local Scoop',
    description:
      'Newsroom notes, community updates, and reported items that help Florida readers follow local market life.',
  },
  {
    name: 'Worth the Trip',
    slug: 'worth-the-trip',
    short: 'Worth the Trip',
    description:
      'Longer Florida outings built around a market, a main street, or a town worth the drive.',
  },
  {
    name: 'Market Insider',
    slug: 'market-insider',
    short: 'Insider',
    description:
      'Practical guidance for shoppers, vendors, and organizers, drawn from official rules and confirmed logistics.',
  },
] as const;

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function getCategoryByName(name: string) {
  return CATEGORIES.find((category) => category.name === name);
}

export function categoryPath(name: string) {
  const category = getCategoryByName(name);
  return category ? `/category/${category.slug}/` : '/';
}
