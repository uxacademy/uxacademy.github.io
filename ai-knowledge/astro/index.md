# Astro ในโปรเจกต์นี้

[กลับสารบัญ](../index.md)

เว็บเป็น static ล้วน ใช้ `astro` 7.5.2, `@astrojs/sitemap` 3.7.8 และ `@astrojs/react` 7.1.11 ตาม [package-lock.json](../../package-lock.json)

## อ่านไฟล์ไหน

| งาน | เอกสาร Astro | ของจริงในเว็บ |
| --- | --- | --- |
| เพิ่มหน้า | [astro-pages.mdx](astro-pages.mdx) | `src/pages/workshop.astro` |
| URL ที่สร้างจากข้อมูล | [routing.mdx](routing.mdx) | `src/pages/[...path].astro`, `src/data/legacy.ts` |
| โครงหน้า `<head>` เมนู และ footer | [layouts.mdx](layouts.mdx) | `src/layouts/Base.astro` |
| component, props และ slot | [astro-components.mdx](astro-components.mdx) | `src/components/SectionHead.astro` |
| `client:*`, `set:html`, `is:inline`, `define:vars` | [directives-reference.mdx](directives-reference.mdx) | `client:only` ใน `src/pages/for/hrd.astro`, `set:html` ใน `src/components/Analytics.astro`, อีกสองตัวใน `src/components/LangBar.astro` |
| บทความเก่า | [content-collections.mdx](content-collections.mdx) | `src/content.config.ts`, `src/content/posts/` |
| CSS เฉพาะหน้าและ CSS กลาง | [styling.mdx](styling.mdx) | `src/styles/global.css` ค่าที่ใช้ได้อยู่ใน [DESIGN.md](../../DESIGN.md) |
| สคริปต์ในเบราว์เซอร์ | [client-side-scripts.mdx](client-side-scripts.mdx) | `src/components/Analytics.astro` |
| จอสาธิตที่เป็น React | [framework-components.mdx](framework-components.mdx), [react.mdx](react.mdx) | `src/stageshow/`, `src/pages/for/hrd.astro` |
| สองภาษา | [internationalization.mdx](internationalization.mdx) | [i18n.md](../i18n.md) |
| sitemap และ hreflang | [sitemap.mdx](sitemap.mdx) | `astro.config.mjs` |
| แก้ของที่เปลี่ยนไปใน v7 | [v7.mdx](v7.mdx) | |

ลิงก์ที่ขึ้นต้นด้วย `/en/` ในเอกสารคือหน้าใน `https://docs.astro.build` เรื่องที่ไม่มีในตาราง ค้นจาก [Astro Docs MCP](https://docs.astro.build/en/guides/build-with-ai/)

## กับดักที่เจอแล้ว

- ไฟล์ใน `src/pages/` ถูก build ขึ้นเว็บจริงทุกไฟล์ ยกเว้นชื่อที่ขึ้นต้นด้วย `_`
- เพิ่ม integration แล้วต้อง restart dev server ไม่อย่างนั้นส่วน React หายไปโดยไม่มี error
- `import.meta.env.PROD` เป็นจริงใน `npm run preview` ด้วย ถ้าต้องการให้ทำงานเฉพาะเว็บจริง ให้ตรวจ `location.hostname`
- เว็บไม่ได้ใช้ `<ClientRouter />` ถ้าเพิ่ม ต้องทบทวนการนับ page view และการผูก listener

## เมื่ออัปเกรด Astro

1. เปิด URL ใน [sources.tsv](../sources.tsv) แล้วเปลี่ยน commit เป็นตัวที่ตรงกับเวอร์ชันใหม่ใน `package-lock.json` ใน [withastro/docs](https://github.com/withastro/docs) มี commit ชื่อ `[ci] release astro@…` บอกจุดที่เอกสารเปลี่ยนตามเวอร์ชัน
2. คัดลอกทับทั้งชุดโดยไม่แก้เนื้อหา แล้วปรับเวอร์ชันและวันที่ใน `sources.tsv` กับหน้านี้
3. ถ้าขึ้นเวอร์ชันหลัก ให้เปลี่ยน `v7.mdx` เป็นคู่มืออัปเกรดของเวอร์ชันนั้น

เอกสาร `.mdx` ในโฟลเดอร์นี้มาจาก withastro/docs ใช้ใบอนุญาต [MIT](LICENSE)
