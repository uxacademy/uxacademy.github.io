# SEO · จัดการ metadata และการค้นหาของหน้าภาษาไทย

[กลับสารบัญ](../README.md) · [GitHub #5](https://github.com/uxacademy/uxacademy.github.io/issues/5)

ให้หน้าภาษาไทยที่เผยแพร่แล้วถูกค้นเจอ แชร์แล้วเห็นภาพ และรักษาทางเข้าจากบทความเก่า ตกลงขอบเขตเมื่อ 31 ธันวาคม 2026

## ข้อตกลง

- **ภาษา** issue นี้ทำเฉพาะภาษาไทย ส่วน hreflang, canonical และ OG ภาษาอังกฤษทำพร้อมหน้าอังกฤษใน [#4](../03-i18n/README.md)
- **หน้าที่ให้ค้นเจอ** ทุกหน้าใน sitemap รวมบทความเก่า 17 เรื่อง `/blog/page2/` และ `/brand/` ส่วน admin และแม่แบบแบรนด์เป็น noindex
- **description ของบทความเก่า** ใช้ชื่อเรื่องไปก่อน
- **Structured data** มี `Organization` กับ `WebSite` ที่หน้า Home ใน [index.astro](../../src/pages/index.astro) เพิ่ม `Event` เมื่อมีรอบเรียน และ `Course` เมื่อมีหน้าของแต่ละเวิร์กช็อป

| หน้า | ตอบคนที่ค้นเรื่อง |
| --- | --- |
| Home | UX Academy คือใคร และ UX ช่วยแก้อะไร |
| Workshop | อบรมหรือเวิร์กช็อป UX และ AI ได้ฝึกอะไร |
| `/for/…` | คนในสายงานนั้นใช้ AI สร้างแอปแก้งานตัวเองอย่างไร |
| Blog | ความรู้ UX |

title เอาเรื่องที่คนค้นขึ้นก่อนชื่อแบรนด์ ยกเว้น Home ร่างจากเนื้อหาบนหน้า ยังไม่มีข้อมูลคำค้นจริงรองรับ

## ภาพแชร์

[Base.astro](../../src/layouts/Base.astro) ใช้ `public/images/share/default.png` ทุกหน้า หน้าที่มีภาพของตัวเองส่ง `image` เข้าไป ตอนนี้มีสามหน้าใน `/for/` ใช้สีพื้นของหน้านั้น ข้อความแนวเดียวกันว่า "ลดงานซ้ำซ้อนของ… ด้วยแอปที่คุณสร้างเอง" และจอแอปจาก `src/stageshow/`

จอแอปเป็นภาพนิ่ง `docs/share/app-*.png` จับจากจอ `home` ของ HrApp, `today` ของ SalesApp และ `found` ของ ProcurementApp ที่กว้าง 360 ถ้าแก้แอปต้องจับใหม่ ภาพไม่เปลี่ยนตามเอง

แก้ภาพที่ [docs/share/index.html](../../docs/share/index.html) แล้วสร้าง PNG ใหม่ด้วย Chrome เปลี่ยน `hrd` ทั้งสองที่เป็นชื่อภาพที่ต้องการ

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$(mktemp -d)" --hide-scrollbars --window-size=1200,630 --screenshot="$PWD/public/images/share/hrd.png" "file://$PWD/docs/share/index.html#hrd"
```

## เกณฑ์ที่ npm test ตรวจ

- ทุกหน้าใน sitemap มี title, description และ canonical อย่างละหนึ่ง และ canonical ตรงกับ URL ของหน้า
- ทุกหน้าใน sitemap มี `og:image` เป็น URL เต็ม และไฟล์มีจริง
- Home มี structured data เฉพาะ `Organization` และ `WebSite`
- หน้า noindex ไม่อยู่ใน sitemap

## ตรวจหลัง deploy

- [ ] ส่ง `https://uxacademy.in.th/sitemap-index.xml` ใน Search Console ถ้ายังไม่เคยส่ง
- [ ] ใช้ URL Inspection กับ Home, Workshop, หน้า `/for/` หนึ่งหน้า และบทความเก่าหนึ่งเรื่อง
- [ ] ดูรายงาน Pages หา URL เก่าที่ตอบ 404 เทียบกับแผนใน [README](../../README.md)
- [ ] เช็กหน้า Home ใน [Rich Results Test](https://search.google.com/test/rich-results) และ [Schema Validator](https://validator.schema.org/)
- [ ] แชร์ลิงก์ Home และ `/for/hrd/` ใน LINE และ Facebook ถ้ายังเห็นข้อมูลเก่า ล้างด้วย [Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [ ] เมื่อมีข้อมูลคำค้นใน Search Console แล้ว กลับมาทบทวน title

## ตัวอย่างสำหรับ #4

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
