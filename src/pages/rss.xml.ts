import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articlePath, getPublishedArticles } from '../lib/articles';
import { SITE } from '../lib/site';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();

  return rss({
    title: `${SITE.name} Newsroom`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.subhead,
      pubDate: article.data.published_date,
      link: articlePath(article),
      categories: [article.data.category],
    })),
    customData: '<language>en-us</language>',
  });
}
