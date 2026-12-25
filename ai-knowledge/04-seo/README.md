# SEO · จัดการ metadata และการค้นหาสำหรับเว็บสองภาษา

[กลับสารบัญ](../README.md) · [GitHub #5](https://github.com/uxacademy/uxacademy.github.io/issues/5)

ให้หน้าที่พร้อมเผยแพร่มี URL และข้อมูลแสดงผลตรงกับภาษา โดยคงทางเข้าจากบทความเก่าและส่งต่อไปยัง Workshop ได้

## จุดเริ่มต้น

Base มี title, description, canonical, OG พื้นฐานและ noindex แล้ว Gate เปิด noindex ให้ admin และ sitemap กรอง /admin/ ไว้ ยังไม่มี og:image กลางหรือ alternate ภาษาคู่ ระวัง alternate ของ RSS ที่มีอยู่

[src/layouts/Base.astro](../../src/layouts/Base.astro) · [src/components/admin/Gate.astro](../../src/components/admin/Gate.astro) · [src/pages/404.astro](../../src/pages/404.astro) · [astro.config.mjs](../../astro.config.mjs) · [src/pages/[...path].astro](../../src/pages/%5B...path%5D.astro) · [src/pages/workshop.astro](../../src/pages/workshop.astro) · [src/pages/for/hrd.astro](../../src/pages/for/hrd.astro) · [GLOSSARY.md](../../GLOSSARY.md)

**งานที่เกี่ยวข้อง** — ตรวจ SEO ภาษาไทยได้ทันที ส่วนภาษาอังกฤษอิงหน้าที่เผยแพร่จาก #4

## คำถามสำหรับ grill พร้อมข้อเสนอเบื้องต้น

1. ให้ Home ตอบคำถามว่า UX Academy ช่วยอะไรและ Workshop ตอบว่าได้ฝึกอะไรดีไหม? แนะนำกำหนดเจตนาการค้นหาแยกตามหน้า
2. จะให้หน้าใดเข้า index บ้าง? แนะนำเริ่มจากหน้าสาธารณะที่เนื้อหาพร้อม แยก admin และ 404 ออก
3. จะเพิ่ม structured data ประเภทไหน? แนะนำเริ่มเฉพาะข้อมูลที่ยืนยันบนหน้าจริงและเลื่อน Event จนมีรอบเรียน

## แนวทางทดลองหลังตกลงขอบเขต

1. ตรวจ HTML ใน dist และ [sitemap index](https://uxacademy.in.th/sitemap-index.xml) พร้อมไฟล์ลูก เทียบ URL กับตารางจาก 03 รักษา https://uxacademy.in.th และ trailing slash ให้สอดคล้อง
2. ตัวอย่างคู่ /contact/ และ /en/contact/ ใช้ canonical ของแต่ละภาษา ใส่ hreflang th และ en เป็น URL เต็มทั้งสองฝั่งรวมตัวเอง หน้าไทยล้วนอย่าเพิ่ม alternate ที่ยังไม่มี
3. กำหนดภาพแชร์สำรองและภาพเฉพาะหน้า ตรวจสถานะไฟล์ ทบทวนข้อความที่ผู้ใช้เห็นจริงก่อนเขียน JSON-LD ห้ามคาดเดาราคา รีวิว หรือวันเริ่มเรียน

## เกณฑ์ตรวจรับที่เสนอ

- [ ] ทดสอบ HTML ที่ build แล้วมี title, description, canonical อย่างละหนึ่งในหน้าที่ให้ index ภาษาและ OG ตรงหน้า ไม่มี alternate เสีย
- [ ] ตรวจ admin ยัง noindex และไม่อยู่ใน sitemap ตรวจ 404 และ RSS แยกจากหน้าคู่ภาษา
- [ ] บันทึกผลตรวจตัวอย่าง Home, Workshop, หน้า for และบทความภาษาเดียว พร้อมแผนตรวจ Search Console หลัง deploy หากเข้าถึงได้
- [ ] รัน `npm run build && npm test` แล้วแนบผลพร้อมข้อจำกัด

## ตัวอย่างสำหรับทดสอบ

ตัวอย่างใน head ของหน้าไทยเมื่อแปล Contact ครบแล้ว

```html
<link rel="canonical" href="https://uxacademy.in.th/contact/">
<link rel="alternate" hreflang="th" href="https://uxacademy.in.th/contact/">
<link rel="alternate" hreflang="en" href="https://uxacademy.in.th/en/contact/">
```

ฝั่งอังกฤษใช้ alternate ชุดเดียวกันและเปลี่ยน canonical เป็น /en/contact/ แบบ URL เต็ม อย่าสร้างตัวอย่างนี้ใน production ก่อนทั้งสอง URL ใช้ได้จริง

## แหล่งอ้างอิง

[Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) · [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) · [Google canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) · [Astro sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) · [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

สกิลใน repo · [$seo-audit](../../.agents/skills/seo-audit/SKILL.md) · [$schema](../../.agents/skills/schema/SKILL.md)

เริ่มด้วย `$grill-with-docs issue 5` ตรวจข้อเท็จจริงจากโค้ดล่าสุด ถามเฉพาะเรื่องที่ยังเปิดอยู่ บันทึกข้อสรุปและปรับ checklist ก่อน implement เมื่อผู้ใช้ยืนยันแล้ว
