# AI Guidelines & Tests · ให้ AI เพิ่มหน้าและตรวจงานได้จาก repo

[กลับสารบัญ](../README.md) · [GitHub #7](https://github.com/uxacademy/uxacademy.github.io/issues/7)

ให้ session ใหม่ค้นพบกติกา ตัวอย่างและคำสั่งตรวจได้จากจุดเดียว ป้องกันการแก้หน้าใหม่แล้วทำ URL เดิมหรือเส้นทาง Workshop เสีย

## จุดเริ่มต้น

[AGENTS.md](../../AGENTS.md) เป็นทางเข้าแล้ว และ [DESIGN.md](../../DESIGN.md) คุมหน้าตา npm test จับค่าสีกับขนาดตัวอักษรนอกระบบ ส่วนการตรวจ fragment, browser และภาพอัตโนมัติยังไม่ได้ทำ

CI ที่ master ใช้ Node 24, npm ci, npm run build และ npm test ก่อนส่ง dist ไป Pages ปัจจุบัน check-dist ตรวจบาง URL และลิงก์รูทแต่ตัด fragment ออก ส่วนการตรวจ Workshop เลือกเพียง match แรก ภาพเดิมเป็นหลักฐานการ review ในอดีต

[README.md](../../README.md) · [GLOSSARY.md](../../GLOSSARY.md) · [package.json](../../package.json) · [scripts/check-dist.mjs](../../scripts/check-dist.mjs) · [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml) · [docs/review/README.md](../../docs/review/README.md) · [src/components/booking/REHEARSAL.md](../../src/components/booking/REHEARSAL.md) · [src/stageshow/REHEARSAL.md](../../src/stageshow/REHEARSAL.md)

**งานที่เกี่ยวข้อง** — เริ่มบันทึกได้ทันที เพิ่มกฎตามข้อสรุป #2–#6 ทีละข้อ

## คำถามสำหรับ grill พร้อมข้อเสนอเบื้องต้น

1. ให้ AGENTS.md ระดับ repo เป็นทางเข้าแบบสั้นดีไหม? แนะนำชี้ไปยังตัวอย่างจริงและกติกาที่ตกลงแล้ว
2. อะไรต้องบล็อกการ deploy? แนะนำ URL ขาดและข้อมูลผิดที่ตรวจซ้ำได้ ส่วนภาพเริ่มจาก review
3. หน้าไหนเป็นตัวอย่างเพิ่มหน้าใหม่? แนะนำ Contact หลังผ่าน i18n และใช้ Home → Workshop เป็นเส้นทางทดสอบหลัก

## แนวทางทดลองหลังตกลงขอบเขต

1. เริ่ม checklist ตั้งแต่ 01 แล้วเก็บตัวอย่างเมื่อแต่ละเรื่องตกลง อย่าบังคับใช้ข้อเสนอที่ยังไม่ได้ข้อสรุป แยกคำศัพท์ใน GLOSSARY ออกจากวิธีเขียนโค้ดและเหตุผลของ ADR
2. สร้าง fixture เชิงลบ เช่น ลบ id ของการ์ดใบที่สองหรือสร้าง alternate ที่ไม่ย้อนกลับ ให้ test รายงาน source และ target ตรวจทุก anchor ที่เกี่ยวข้องรวม legacy จากรายการอิสระ
3. แบ่งการตรวจเป็น build/type, HTML ใน dist และ browser สำหรับ interaction หากใช้ Playwright ให้ตรึง browser, OS, fonts และหยุด animation อย่างเหมาะสม ตรวจภาพใหม่ก่อนรับ baseline

## เกณฑ์ตรวจรับที่เสนอ

- [ ] ให้ session ใหม่ทำตามคู่มือจาก checkout สะอาดได้โดยไม่อาศัย path บนเครื่องเดิมและไม่ต้องติดตั้ง skill แบบ global
- [ ] แนบตัวอย่าง test ที่ fail เมื่อทำ fixture เสียและผ่านเมื่อแก้ รวม npm run build แล้ว npm test ใน CI
- [ ] ระบุตาราง route × ภาษา × ธีม × viewport ที่ต้องตรวจ แยกสิ่งที่ตรวจอัตโนมัติกับสิ่งที่ต้องดูด้วยคน
- [ ] รัน `npm run build && npm test` แล้วแนบผลพร้อมข้อจำกัด

## ตัวอย่างสำหรับทดสอบ

ตัวอย่างลำดับตรวจใน checkout ใหม่ ใช้ Node 24 ตาม workflow

```sh
npm ci
npm run build
npm test
npm run preview
```

ตรวจ browser ด้วย Home → ทดลองจองบัตร → ดู Workshop → เลือกหัวข้อ → เปิดหน้า Contact หยุดก่อนส่งข้อความจริง เทียบกับการเข้า /workshop/#course-2 โดยตรง ตรวจทุกครั้งที่เพิ่มภาษาหรือธีมใหม่

## แหล่งอ้างอิง

[Codex AGENTS.md](https://developers.openai.com/codex/guides/agents-md/) · [Astro testing](https://docs.astro.build/en/guides/testing/) · [Playwright screenshots](https://playwright.dev/docs/test-snapshots)

เริ่มด้วย `$grill-with-docs issue 7` ตรวจข้อเท็จจริงจากโค้ดล่าสุด ถามเฉพาะเรื่องที่ยังเปิดอยู่ บันทึกข้อสรุปและปรับ checklist ก่อน implement เมื่อผู้ใช้ยืนยันแล้ว
