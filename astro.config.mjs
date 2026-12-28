import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://uxacademy.in.th',
  trailingSlash: 'ignore', // ให้ /admin เปิดได้ใน npm run dev ส่วนลิงก์และไฟล์ที่ build ยังลงท้ายด้วย / ตามเดิม
  integrations: [sitemap({ filter: page => !page.includes('/admin/') }), react()],
});
