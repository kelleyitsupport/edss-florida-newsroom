// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static export for Cloudflare Pages: `npm run build` writes `dist/`.
export default defineConfig({
  site: 'https://news.edssflorida.org',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
