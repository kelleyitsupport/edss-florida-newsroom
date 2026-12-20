# EDSS Florida Newsroom

This repository is the static Astro site for `news.edssflorida.org`.

Read `EDSS-CONTEXT.md` before drafting, editing, or publishing any article.

## Publishing rules

- Store articles in `src/content/articles/` as Markdown with the required YAML frontmatter.
- Keep new work at `draft: true` until QA passes.
- Set `draft: false` only for approved stories.
- Do not invent dates, prices, vendor lineups, quotes, or attendance.
- Production output is a static `dist/` bundle deployed with Cloudflare Workers Static Assets (`npm run build` then `npx wrangler deploy`).
