import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://uxacademy.in.th',
  trailingSlash: 'ignore', // ให้ /admin เปิดได้ใน npm run dev ส่วนลิงก์และไฟล์ที่ build ยังลงท้ายด้วย / ตามเดิม
  // ไม่ตั้ง fallback เพราะ Astro จะสร้าง /en/ ให้หน้าที่ยังไม่แปลด้วย
  i18n: { defaultLocale: 'th', locales: ['th', 'en'], routing: { prefixDefaultLocale: false } },
  integrations: [
    // hreflang มาจาก sitemap ซึ่งจับคู่เฉพาะหน้าที่มีสองภาษา
    sitemap({ filter: page => !page.includes('/admin/'), i18n: { defaultLocale: 'th', locales: { th: 'th', en: 'en' } } }),
    react(),
  ],
});
