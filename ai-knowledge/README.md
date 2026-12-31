# UX Academy · คู่มือสำหรับ session ถัดไป

เริ่มที่ issue ที่ต้องการ เปิดคู่มือหัวข้อเดียว แล้วอ่านไฟล์ที่ลิงก์ไว้ บันทึก ณ 25 ธันวาคม 2026 ข้อเสนอและตัวอย่างยังรอ grill ให้ยึดข้อสรุปล่าสุดใน issue และตรวจเทียบโค้ดก่อนลงมือ

| GitHub | คู่มือและแหล่งข้อมูล | คำสั่ง |
| --- | --- | --- |
| [#2](https://github.com/uxacademy/uxacademy.github.io/issues/2) | [Homepage · พาคนจากหน้าแรกไปเลือกเวิร์กช็อป](01-homepage/README.md) | `$grill-with-docs issue 2` |
| [#3](https://github.com/uxacademy/uxacademy.github.io/issues/3) | [Analytics · วัดการเดินทางจาก Home ไป Workshop](02-analytics/README.md) | `$grill-with-docs issue 3` |
| [#4](https://github.com/uxacademy/uxacademy.github.io/issues/4) | [i18n · เพิ่มภาษาอังกฤษพร้อมรักษา URL ภาษาไทย](03-i18n/README.md) | `$grill-with-docs issue 4` |
| [#5](https://github.com/uxacademy/uxacademy.github.io/issues/5) | [SEO · จัดการ metadata และการค้นหาของหน้าภาษาไทย](04-seo/README.md) | `$grill-with-docs issue 5` |
| [#6](https://github.com/uxacademy/uxacademy.github.io/issues/6) | [Theme · รองรับ Light, Dark และ System โดยคงสีแบรนด์](05-theme/README.md) | `$grill-with-docs issue 6` |
| [#7](https://github.com/uxacademy/uxacademy.github.io/issues/7) | [AI Guidelines & Tests · ให้ AI เพิ่มหน้าและตรวจงานได้จาก repo](06-guidelines/README.md) | `$grill-with-docs issue 7` |

## วิธีทำงาน

- #2 ปิดแล้ว แก้หน้าตาเว็บให้เริ่มจาก [DESIGN.md](../DESIGN.md) #3 และ #4 ขึ้นเว็บแล้ว งานที่เหลืออยู่ในแต่ละ issue ส่วน #5 ตกลงเฉพาะภาษาไทยแล้ว ทำ #6 แยกได้ เก็บข้อทดสอบใน #7 ตลอดทาง
- อ่าน [คำศัพท์](../GLOSSARY.md) โดยเฉพาะเวิร์กช็อปที่กำลังจะเปิดกับรอบเรียน แล้วตรวจ [แผนรักษา URL](../README.md) และสถานะล่าสุดของ issue รวมความคิดเห็น เช่น `gh issue view 2 --comments` คู่กับ `gh issue view 2`
- ใช้ [grill-with-docs](../.agents/skills/grill-with-docs/SKILL.md) ร่วมกับ [grilling](../.agents/skills/grilling/SKILL.md) และ [domain-modeling](../.agents/skills/domain-modeling/SKILL.md) ถามสิ่งที่ตัดสินใจได้ในรอบนี้พร้อมคำแนะนำ รอคำตอบก่อนถามเรื่องที่ขึ้นต่อกัน
- เมื่อคำศัพท์ชัดให้ใช้ [รูปแบบ glossary](../.agents/skills/domain-modeling/GLOSSARY-FORMAT.md) เก็บเฉพาะภาษาโดเมน ส่วนการตัดสินใจที่ย้อนกลับยาก มีทางเลือกและต้องอาศัยบริบทจึงเข้าใจ ให้เสนอ [ADR](../.agents/skills/domain-modeling/ADR-FORMAT.md) ใน docs/adr/ สรุปขอบเขต สิ่งที่ไม่ทำ และเกณฑ์ผ่านให้ผู้ใช้ยืนยันก่อน implement
- หลังตกลง อัปเดตข้อมูลหัวข้อนั้นเมื่อโค้ดหรือแหล่งอ้างอิงเปลี่ยน ตรวจเวอร์ชันจาก [package-lock](../package-lock.json) คู่กับเอกสารต้นทางเสมอ

## บริบทภายใน

[บทเรียนหน้าแนะนำ](../ai-note/landing-page-lessons.md) · [แนวคิดโฆษณา](../ai-note/ads-thinking.md) · [HRD](../ai-note/hrd-context.md) · [จัดซื้อ](../ai-note/procurement-context.md) · [ขายและการตลาด](../ai-note/sales-marketing-context.md) · [ภาพตัวอย่าง](../docs/anyone-can-build/) · [ผล review เดิม](../docs/review/README.md)

## สกิลเฉพาะโปรเจกต์

- [Marketing Skills รุ่นที่ติดตั้ง](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills) ใช้ cro และ copywriting กับ #2, analytics และ conversion-tracking กับ #3, seo-audit และ schema กับ #5 เก็บใน [.agents/skills](../.agents/skills/) พร้อม [MIT](../.agents/skills/LICENSE-marketingskills.txt) ตัวอย่าง tracking เป็นเอกสารและไฟล์ประกอบสกิล ไม่ได้ติดตั้ง tracker บนเว็บ
- UX Academy 8 ตัว เริ่มที่ [uxacademy](../.agents/skills/uxacademy/SKILL.md) ดูผลเป็นหน้าเว็บได้ที่ /admin/brand/
- [Claude Skills ของ borghei](https://github.com/borghei/Claude-Skills/tree/8af464db1719d78007b18bb60079f805ab857739/marketing) ชุดการตลาด 11 ตัว เปลี่ยนชื่อ copywriting เป็น [copywriting-audit](../.agents/skills/copywriting-audit/SKILL.md) เพราะชื่อซ้ำกับชุด Marketing Skills ใช้และแจกจ่ายได้พร้อม [ใบอนุญาต](../.agents/skills/LICENSE-borghei.txt) แต่ห้ามนำไปขายหรือทำเป็นบริการที่คุณค่าหลักมาจาก skill เหล่านี้
- [Matt Pocock Skills](https://github.com/mattpocock/skills/tree/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills) สำเนาครบทุกหมวดจากวันที่ 28 ธันวาคม 2026 รวมหมวด in-progress ที่ผู้เขียนระบุว่ายังทดลองอยู่ พร้อม [MIT](../.agents/skills/LICENSE-mattpocock.txt) หากไม่มี Skill tool ให้อ่าน SKILL.md โดยตรง
