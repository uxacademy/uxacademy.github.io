# i18n · ภาษาอังกฤษใน /en/

[กลับสารบัญ](../README.md) · [GitHub #4](https://github.com/uxacademy/uxacademy.github.io/issues/4) มีข้อตกลงและเกณฑ์ตรวจรับทั้งหมด · [ข้อความเทียบสองภาษา](copy-en.md)

**สถานะ** ขึ้นเว็บจริงแล้ว 31 ธันวาคม 2026 ทั้ง 4 หน้าและแถบถามภาษา ข้อความ ความเป็นส่วนตัว และชื่อบริษัทตรวจรับแล้ว เกณฑ์ที่ยังเหลืออยู่ใน issue

## ทำงานอย่างไร

- ภาษาไทยใช้ URL เดิม อังกฤษอยู่ที่ `/en/…` ตั้งใน [astro.config.mjs](../../astro.config.mjs) ไม่ตั้ง `fallback` เพราะ Astro จะสร้าง `/en/` ให้หน้าที่ยังไม่แปลด้วย
- ไฟล์ใน `src/pages/en/` เรียกหน้าไทยมาใช้เป็น component โครงหน้าจึงมีชุดเดียว แต่ละหน้าอ่านภาษาจาก `Astro.currentLocale`
- ข้อความอยู่ใน `src/i18n/` แยกตามหน้า ภาษาอังกฤษใช้ `typeof th` ถ้าขาด key ใด `npm run build` จะไม่ผ่าน ถ้ารายการสั้นกว่า `npm test` จะไม่ผ่าน
- [src/i18n/index.ts](../../src/i18n/index.ts) มีรายการหน้าที่แปลแล้ว เมนู แถบถามภาษา ลิงก์ภาษาใน footer และป้าย "(in Thai)" อ่านจากที่นี่
- [LangBar.astro](../../src/components/LangBar.astro) เดาภาษาในเครื่อง แสดงแถบถามภาษา และจำคำตอบใน `localStorage` ชื่อ `language` เป็น `th`, `en` หรือ `dismissed` เมื่อกด ✕ ถ้าจะลองใหม่ ให้ลบค่านี้
- คนที่เลือกแล้วและเข้าลิงก์ของอีกภาษา จะถูกพาไปหน้าคู่กันก่อนหน้าแสดงและก่อน GA4 เริ่ม ยกเว้นมาจากหน้าคู่กันเอง เช่น กด "Thai version" ใน `/en/privacy/`
- แถบคุกกี้รอจนตอบแถบถามภาษา `npm test` รันสคริปต์นี้กับผู้เข้าชมแต่ละแบบตามตารางใน issue
- hreflang มาจาก `@astrojs/sitemap` ซึ่งจับคู่เฉพาะหน้าที่มีสองภาษา ไม่ต้องใส่ใน `<head>`
- ภาพบทเรียนใช้ไฟล์เดียว คำอังกฤษใน [art.ts](../../src/i18n/art.ts) แทนที่ `<text>` ตามลำดับตอน build คำต้องสั้นพอดีกรอบเดิม

## กติกาและเหตุผล

| กติกา | เพราะ |
| --- | --- |
| บอกบนหน้าอังกฤษว่า Taught in Thai, Coming soon และ No dates yet ไม่ใช้ Upcoming workshop | ผู้อ่านหลักคือคนที่อาจจ้างอบรมภายในหรือที่ปรึกษา ต้องไม่เข้าใจผิดว่ามีรอบเรียนภาษาอังกฤษหรือมีวันเรียนแล้ว |
| แปลตามความหมายและน้ำเสียงแบรนด์ แล้วเจ้าของเว็บอนุมัติทีละหน้า | AI เป็นผู้ร่าง ยังไม่มีเจ้าของภาษาตรวจ |
| ข้อเท็จจริงแก้สองภาษาพร้อมกัน สำนวนตามทีหลังได้ | build จับไม่ได้ว่าคำแปลเก่ากว่า |
| ความเป็นส่วนตัวให้ยึดฉบับไทย ถ้าแก้ให้ผู้รับผิดชอบ PDPA ตรวจ | มีฉบับหลักฉบับเดียวเมื่อตีความต่างกัน |
| ไม่พาไปอีกภาษาจนกว่าผู้อ่านจะเลือก | คนต่างชาติในไทยและคนไทยที่ตั้งเครื่องเป็นอังกฤษเดาจากเครื่องไม่ได้ และ [Google แนะนำให้เลี่ยง](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) |
| ไม่ส่ง IP ไปถามบริการหาประเทศ | ไม่ต้องส่งข้อมูลผู้เข้าชมออกไป |

## เพิ่มหน้าอังกฤษ

1. ย้ายข้อความของหน้าไทยไปไว้ใน `src/i18n/<หน้า>.ts` ทั้ง `th` และ `en`
2. สร้าง `src/pages/en/<หน้า>.astro` เรียกหน้าไทย ตามแบบ `src/pages/en/contact.astro`
3. เพิ่ม URL ใน `TRANSLATED` ของ `src/i18n/index.ts` และใน `must`, `bilingual` กับรายชื่อไฟล์ข้อความของ `scripts/check-dist.mjs`

## แหล่งอ้างอิง

[Astro i18n routing](https://docs.astro.build/en/guides/internationalization/) · [Astro i18n helpers](https://docs.astro.build/en/reference/modules/astro-i18n/) · [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
