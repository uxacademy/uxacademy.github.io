# i18n · เพิ่มภาษาอังกฤษพร้อมรักษา URL ภาษาไทย

[กลับสารบัญ](../README.md) · [GitHub #4](https://github.com/uxacademy/uxacademy.github.io/issues/4)

เพิ่มภาษาอังกฤษทีละหน้าโดยแชร์โครงสร้างหน้ากับภาษาไทย ให้ผู้ใช้เปลี่ยนภาษาแล้วยังอยู่ที่เนื้อหาเดิมได้เมื่อมีคำแปล

## จุดเริ่มต้น

Astro static ใช้ trailingSlash ignore ลิงก์และไฟล์ที่ build ลงท้ายด้วย / และมี [...path].astro สำหรับบทความเก่า 17 เรื่อง Base กำหนด lang=th และ og:locale=th_TH ตายตัว เมนูเช็ก path ตรง ๆ หน้า Contact มีทั้งข้อความ ตัวอย่างอีเมลและหัวข้อใน topics

[astro.config.mjs](../../astro.config.mjs) · [src/layouts/Base.astro](../../src/layouts/Base.astro) · [src/pages/contact.astro](../../src/pages/contact.astro) · [src/components/Inquiry.astro](../../src/components/Inquiry.astro) · [src/data/site.ts](../../src/data/site.ts) · [src/pages/[...path].astro](../../src/pages/%5B...path%5D.astro) · [src/data/legacy.ts](../../src/data/legacy.ts) · [src/pages/feed.xml.ts](../../src/pages/feed.xml.ts) · [README.md](../../README.md)

**งานที่เกี่ยวข้อง** — ใช้ข้อความจาก #2 และทำ hreflang, canonical กับ OG ภาษาอังกฤษที่ย้ายมาจาก #5 ดูตัวอย่างใน [คู่มือ SEO](../04-seo/README.md)

## คำถามสำหรับ grill พร้อมข้อเสนอเบื้องต้น

1. คง /contact/ สำหรับไทยและใช้ /en/contact/ สำหรับอังกฤษดีไหม? แนะนำให้ภาษาไทยเป็นค่าเริ่มต้นโดยไม่เติม prefix
2. เริ่ม Contact ก่อนแล้วตามด้วย Home และ Workshop ดีไหม? แนะนำทดลอง Contact ภายในก่อนเปิดเส้นทางหลักทั้งคู่พร้อมกัน
3. หน้าไม่มีคำแปลทำอย่างไร? แนะนำแสดงสถานะภาษาไทยเท่านั้นและไม่สร้างหน้าอังกฤษปลอม

## แนวทางทดลองหลังตกลงขอบเขต

1. ลองตั้ง i18n.defaultLocale เป็น th, locales เป็น th กับ en และ routing.prefixDefaultLocale เป็น false ตรวจเวอร์ชัน Astro ใน package-lock ก่อนใช้ API สร้าง route ของแต่ละภาษาที่เผยแพร่จริง
2. ทำตาราง page ID → URL ตามภาษาที่มีจริง ใช้ร่วมกับตัวสลับภาษา เมนู current และ SEO ใน 04 ใช้ getRelativeLocaleUrl ช่วยประกอบ URL และตรวจไฟล์ปลายทางเสมอ
3. แยก common กับ copy รายหน้า ใช้ชนิดข้อมูลร่วมตรวจ key ที่ขาด คงรหัส topic และ workshop ข้ามภาษา ตรวจ alt, aria-label, skip link, mailto, title และ description ด้วย

## เกณฑ์ตรวจรับที่เสนอ

- [ ] เปิด /contact/ กับ /en/contact/ โดยตรงได้ สลับไปกลับพร้อม #project ที่มีจริง และ nav current ถูกต้อง
- [ ] build จับ key ที่หายได้ ไม่มีลิงก์ไปหน้าที่ยังไม่แปลหรือ fallback วน
- [ ] ทดสอบ URL บทความทั้ง 17, /blog/page2/, /feed.xml, /#course และลิงก์ไป Workshop ตามภาษาที่เปิดใช้
- [ ] รัน `npm run build && npm test` แล้วแนบผลพร้อมข้อจำกัด

## ตัวอย่างสำหรับทดสอบ

ร่าง config สำหรับทดลองใน defineConfig เดิม โดยเก็บ site, trailingSlash และ integrations เดิมไว้

```js
i18n: {
  defaultLocale: 'th',
  locales: ['th', 'en'],
  routing: { prefixDefaultLocale: false },
}
```

ลองให้ src/pages/contact.astro และ src/pages/en/contact.astro เรียก component เดียว ใช้ข้อมูลคนละภาษา จากนั้นเปิด dist/contact/index.html และ dist/en/contact/index.html เทียบกัน ตรวจว่า mailto ที่ decode แล้วเป็นภาษาเดียวกับปุ่ม รวมถึงสถานะเมนูเมื่อเปลี่ยนภาษา

## แหล่งอ้างอิง

[Astro i18n routing](https://docs.astro.build/en/guides/internationalization/) · [Astro i18n helpers](https://docs.astro.build/en/reference/modules/astro-i18n/) · [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

เริ่มด้วย `$grill-with-docs issue 4` ตรวจข้อเท็จจริงจากโค้ดล่าสุด ถามเฉพาะเรื่องที่ยังเปิดอยู่ บันทึกข้อสรุปและปรับ checklist ก่อน implement เมื่อผู้ใช้ยืนยันแล้ว
