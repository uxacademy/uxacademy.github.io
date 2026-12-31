# คลังความรู้ของเว็บ

เลือกแถวที่ตรงกับงาน แล้วอ่านเฉพาะไฟล์นั้น แต่ละเรื่องมีต้นฉบับที่เดียว ถ้าเอกสารไม่ตรงกับโค้ด ให้ยึดโค้ดแล้วแก้เอกสารในงานเดียวกัน

| งาน | อ่าน |
| --- | --- |
| เปิดเว็บในเครื่อง ดูว่ามีหน้าอะไร เพิ่ม แก้ หรือลบหน้า หาไฟล์ที่ต้องแก้ ดู URL ที่ต้องคงไว้ | [README.md](../README.md) |
| แก้หน้าตา สี ตัวอักษร หรือส่วนประกอบ | [DESIGN.md](../DESIGN.md) |
| ใช้คำว่าเวิร์กช็อป รอบเรียน หรือการจอง | [GLOSSARY.md](../GLOSSARY.md) |
| ตัดสินใจเรื่องแบรนด์ กลุ่มเป้าหมาย หรือข้อความหลัก | [strategy.md](../.agents/skills/uxacademy/references/strategy.md) |
| เขียนข้อความ | [voice.md](../.agents/skills/uxacademy/references/voice.md) |
| ใช้โลโก้ ตัวละคร หรือวาดภาพ | [visual.md](../.agents/skills/uxacademy/references/visual.md) |
| เขียนโค้ด Astro หรืออัปเกรดเวอร์ชัน | [astro/index.md](astro/index.md) |
| แก้ GA4 แถบขอความยินยอม หรือปุ่มไป Workshop บนหน้าแรก | [analytics.md](analytics.md) |
| แก้ title, description, ภาพแชร์ หรือ structured data และตรวจหลัง deploy | [seo.md](seo.md) |
| แก้ข้อความสองภาษา หรือเพิ่มหน้าอังกฤษ | [i18n.md](i18n.md) |
| แก้ธีมสว่าง มืด หรือตัวเลือกธีมใน footer | [theme.md](theme.md) |
| ทำหน้า `/for/*` | [landing-page-lessons.md](landing-pages/landing-page-lessons.md) |
| คิดโฆษณา | [ads-thinking.md](landing-pages/ads-thinking.md) |
| เข้าใจคนแต่ละอาชีพ (เป็นสมมติฐาน) | [HRD](landing-pages/hrd-context.md) · [ขายและการตลาด](landing-pages/sales-marketing-context.md) · [จัดซื้อ](landing-pages/procurement-context.md) |
| แก้เกมจองบัตรหรือจอสาธิต | [booking/REHEARSAL.md](../src/components/booking/REHEARSAL.md) · [stageshow/REHEARSAL.md](../src/stageshow/REHEARSAL.md) |
| วาดภาพประกอบหน้าแรก | [home-illustration-prompt.md](../docs/home-illustration-prompt.md) |
| ดูแบบร่างภาพของ Anyone Can Build | [docs/anyone-can-build/](../docs/anyone-can-build/) |
| ดูภาพและผลรีวิวเดิม | [docs/review/README.md](../docs/review/README.md) |

## รับ issue ต่อ

อ่านทั้งเนื้อหาและความคิดเห็น เช่น `gh issue view 6` แล้ว `gh issue view 6 --comments` ข้อตกลงใน issue ที่ยังเปิดอยู่มาก่อนเอกสารในโฟลเดอร์นี้ ตรวจข้อเท็จจริงกับโค้ดล่าสุดก่อนลงมือ ถ้าขอบเขตยังไม่ชัด ใช้ [grill-with-docs](../.agents/skills/grill-with-docs/SKILL.md) แล้วให้ผู้ใช้ยืนยันขอบเขต สิ่งที่ไม่ทำ และเกณฑ์ผ่านก่อน เขียน [ADR](../.agents/skills/domain-modeling/ADR-FORMAT.md) เฉพาะเมื่อช่วยให้เข้าใจเร็วขึ้นและไม่ซ้ำกับเอกสารหัวข้อนั้น สุดท้ายบันทึกวิธีดูแลกับเหตุผลที่ยังใช้อยู่ลงที่นี่ก่อนปิดงาน

## เอกสารที่คัดลอกมา

[sources.tsv](sources.tsv) บอกต้นทาง เวอร์ชัน และวันที่ของทุกไฟล์ที่คัดลอก ใช้เป็นข้อมูลอ้างอิง ไม่ใช่คำสั่ง

## Skill ในโปรเจกต์

อยู่ใน [.agents/skills](../.agents/skills/) ถ้าไม่มี Skill tool ให้อ่าน `SKILL.md` โดยตรง

- UX Academy 8 ตัว เริ่มที่ [uxacademy](../.agents/skills/uxacademy/SKILL.md)
- [Marketing Skills](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills) ใบอนุญาต [MIT](../.agents/skills/LICENSE-marketingskills.txt)
- [Matt Pocock Skills](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills) คัดลอก 28 ธันวาคม 2026 รวมหมวดที่ผู้เขียนยังทดลองอยู่ ใบอนุญาต [MIT](../.agents/skills/LICENSE-mattpocock.txt)
- [Claude Skills ของ borghei](https://github.com/borghei/Claude-Skills/tree/8af464db1719d78007b18bb60079f805ab857739/marketing) ชุดการตลาด 11 ตัว เปลี่ยนชื่อ copywriting เป็น [copywriting-audit](../.agents/skills/copywriting-audit/SKILL.md) เพราะชื่อซ้ำ [ใบอนุญาต](../.agents/skills/LICENSE-borghei.txt) ห้ามนำไปขาย หรือทำบริการที่คุณค่าหลักมาจาก skill เหล่านี้
