import { getCollection, type CollectionEntry } from 'astro:content';
import { getCategoryByName } from './categories';

export type Article = CollectionEntry<'articles'>;

export function isTemplateEntry(article: Article) {
  return article.id.startsWith('_') || article.id.includes('example-template');
}

export function isPublished(article: Article) {
  return article.data.draft === false && !isTemplateEntry(article);
}

export async function getPublishedArticles() {
  const articles = await getCollection('articles');
  return articles
    .filter(isPublished)
    .sort(
      (a, b) =>
        b.data.published_date.valueOf() - a.data.published_date.valueOf(),
    );
}

export function articlePath(article: Article) {
  return `/articles/${article.id}/`;
}

export function formatEditorialDate(value: Date) {
  return value.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatShortDate(value: Date) {
  return value.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function isoDate(value: Date) {
  return value.toISOString().slice(0, 10);
}

export function locationLine(article: Article) {
  const parts = [article.data.city, article.data.county]
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.join(', ');
}

export function articleCategory(article: Article) {
  return getCategoryByName(article.data.category);
}

export function normalizeSources(article: Article) {
  return (article.data.sources ?? []).map((source) => {
    if (typeof source === 'string') {
      return { label: source, url: source };
    }
    return {
      label: source.label?.trim() || source.url,
      url: source.url,
    };
  });
}

export function hasIfYouGo(article: Article) {
  const box = article.data.if_you_go;
  if (!box) return false;
  return Object.values(box).some((value) => Boolean(value && String(value).trim()));
}

export function featuredImageAlt(article: Article) {
  const alt = article.data.featured_image_alt?.trim();
  if (alt) return alt;
  return article.data.title;
}

export function searchBlob(article: Article) {
  return [
    article.data.title,
    article.data.subhead,
    article.data.category,
    article.data.city,
    article.data.county,
    article.data.author,
  ]
    .join(' ')
    .toLowerCase();
}

export function relatedArticles(current: Article, articles: Article[], limit = 3) {
  const sameDesk = articles.filter(
    (article) =>
      article.id !== current.id && article.data.category === current.data.category,
  );
  const others = articles.filter(
    (article) =>
      article.id !== current.id && article.data.category !== current.data.category,
  );
  return [...sameDesk, ...others].slice(0, limit);
}
