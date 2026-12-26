# EDSS Florida Newsroom

Static digital newsroom for [news.edssflorida.org](https://news.edssflorida.org). Built with Astro and deployed with Cloudflare Workers Static Assets, plus a Worker route for the monthly newsletter.

Mission: **Explore. Discover. Shop. Support.**

The operating standards for future publishing live in [`EDSS-CONTEXT.md`](./EDSS-CONTEXT.md).

## Local development

```bash
npm install
npm run dev
```

The local site runs at `http://localhost:4321`. Newsletter signup posts to `/api/newsletter`, which is served by the Worker. After a production build, preview the full stack with:

```bash
npm run build
npx wrangler d1 execute NEWSLETTER_DB --local --file=./migrations/0001_newsletter_subscribers.sql
npx wrangler dev
```

## Production build

```bash
npm run build
```

`npm run build` runs `astro check` and then writes a static bundle to `dist/`.

## Cloudflare Workers Static Assets

This project uses `output: 'static'` and does **not** use the Cloudflare SSR adapter. [`wrangler.jsonc`](./wrangler.jsonc) points Workers at the Astro `dist/` directory, serves `404.html` for unknown routes, and sends `/api/*` through [`worker/index.ts`](./worker/index.ts). Non-API requests are forwarded to `env.ASSETS.fetch(request)`.

The monthly newsletter writes to the D1 database `edss-newsletter` through the `NEWSLETTER_DB` binding.

Cloudflare Workers Builds should use:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Worker name | `edss-florida-newsroom` |
| Static assets directory | `./dist` (`wrangler.jsonc`) |
| Node version | `22` (`NODE_VERSION=22`) |
| Production branch | `main` |

Local deploy after a successful build:

```bash
npm run build
npx wrangler deploy
```

The Worker is bound to `news.edssflorida.org`. Custom domain DNS remains a one-time human setup step.

## Publish a new article

1. Copy `src/content/articles/_example-template.md` to a new file such as `src/content/articles/your-story-slug.md`.
2. Fill the YAML frontmatter from verified sources. Required fields:

   ```yaml
   title: ""
   subhead: ""
   category: "" # one of the 7 newsroom categories
   published_date: "YYYY-MM-DD"
   last_verified: "YYYY-MM-DD"
   city: ""
   county: ""
   official_url: ""
   featured_image: ""
   draft: true
   ```

3. Optional fields: `author`, `featured_image_alt`, `if_you_go` (`dates`, `hours`, `address`, `admission`, `parking`, `website`), and `sources`.
4. Keep `draft: true` until the story has passed editorial QA.
5. Set `draft: false` only when the article is approved to go live.
6. Commit and push. Cloudflare Workers Builds rebuilds from the production branch.

Draft articles, including the underscore template, are excluded from the homepage, category pages, article routes, and `/rss.xml`.

Never invent dates, prices, vendor lineups, quotes, or attendance.
