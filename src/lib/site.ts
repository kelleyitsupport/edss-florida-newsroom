export const SITE = {
  name: 'EDSS Florida Newsroom',
  shortName: 'EDSS Florida Newsroom',
  domain: 'news.edssflorida.org',
  url: 'https://news.edssflorida.org',
  parentUrl: 'https://edssflorida.org',
  tagline: 'Explore. Discover. Shop. Support.',
  description:
    'The EDSS Florida newsroom covers farmers markets, local makers, market organizers, and independent Florida experiences with verified community reporting.',
  locale: 'en_US',
  defaultAuthor: 'EDSS Florida Newsroom',
} as const;

export function absoluteUrl(pathname: string) {
  return new URL(pathname, SITE.url).href;
}
