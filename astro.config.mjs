import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://uxacademy.in.th',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
