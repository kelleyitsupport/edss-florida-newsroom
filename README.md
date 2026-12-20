# EDSS Florida Newsroom

Static digital newsroom for [news.edssflorida.org](https://news.edssflorida.org). Built with Astro and published as a Cloudflare Pages static export.

Mission: **Explore. Discover. Shop. Support.**

The operating standards for future publishing live in [`EDSS-CONTEXT.md`](./EDSS-CONTEXT.md).

## Local development

```bash
npm install
npm run dev
```

The local site runs at `http://localhost:4321`.

## Production build

```bash
npm run build
```

`npm run build` runs `astro check` and then writes a static bundle to `dist/`.

## Cloudflare Pages

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Node version | `22` (`NODE_VERSION=22`) |
| Production branch | `main` |

This project uses `output: 'static'` and does **not** use the Cloudflare SSR adapter. Pages should serve the files in `dist/` as a static site.

Custom domain cutover for `news.edssflorida.org` is a one-time human setup step.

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

3. Optional fields: `author`, `if_you_go` (`dates`, `hours`, `address`, `admission`, `parking`, `website`), and `sources`.
4. Keep `draft: true` until the story has passed editorial QA.
5. Set `draft: false` only when the article is approved to go live.
6. Commit and push. Cloudflare Pages rebuilds from the production branch.

Draft articles, including the underscore template, are excluded from the homepage, category pages, article routes, and `/rss.xml`.

Never invent dates, prices, vendor lineups, quotes, or attendance.
