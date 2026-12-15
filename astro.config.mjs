import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.SITE_URL;
const base = process.env.BASE_PATH || '/';
const isDraft = process.env.PUBLIC_DRAFT !== 'false';

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  base,
  output: 'static',
  integrations: siteUrl && !isDraft ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
