import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://uxacademy.in.th',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: page => !page.includes('/admin/') }), react()],
});
