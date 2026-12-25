# Analytics · วัดการเดินทางจาก Home ไป Workshop

[กลับสารบัญ](../README.md) · [GitHub #3](https://github.com/uxacademy/uxacademy.github.io/issues/3)

รู้ว่าคนที่เข้าหน้าแรกไปถึงหน้ารวมเวิร์กช็อปกี่รายและใช้จุดใด โดยแยกการคลิกกับการโหลดหน้าปลายทาง

## จุดเริ่มต้น

Base ยังไม่มีตัวเก็บสถิติส่วนกลาง หน้าแรกมีทั้งเมนู ปุ่มและลิงก์เจาะหัวข้อ ส่วน Inquiry ใช้ LINE กับ mailto ที่อาจมีข้อความกรอกไว้ การกดลิงก์ติดต่อยืนยันไม่ได้ว่ามีคนส่งข้อความหรือสมัคร

[src/layouts/Base.astro](../../src/layouts/Base.astro) · [src/pages/index.astro](../../src/pages/index.astro) · [src/pages/workshop.astro](../../src/pages/workshop.astro) · [src/components/Inquiry.astro](../../src/components/Inquiry.astro) · [src/data/site.ts](../../src/data/site.ts) · [ai-note/ads-thinking.md](../../ai-note/ads-thinking.md) · [.github/workflows/deploy.yml](../../.github/workflows/deploy.yml)

**งานที่เกี่ยวข้อง** — ใช้ตำแหน่งจาก #2 เตรียม locale สำหรับ #4 และส่งกรณีทดสอบไป #7

## คำถามสำหรับ grill พร้อมข้อเสนอเบื้องต้น

1. ใช้ session ที่มี Home แล้วตามด้วย Workshop หารด้วย session ที่มี Home ดีไหม? แนะนำนับครั้งเดียวต่อ session ที่วัดได้ และรายงาน direct เข้า Workshop แยก
2. ต้องการเครื่องมือใดและเก็บข้อมูลได้นานแค่ไหน? แนะนำตรวจบัญชีที่มีอยู่และตัดสินใจเรื่อง consent ก่อนโหลด tracker จริง
3. เมื่อมีหลายคลิกจะยกเครดิตให้จุดใด? แนะนำคลิกล่าสุดก่อนถึงครั้งแรกใน session เดียวกัน แยก unknown เมื่อเชื่อมไม่ได้

## แนวทางทดลองหลังตกลงขอบเขต

1. ร่าง event workshop_click พร้อม placement = nav, hero, process, anyone, list, compare และ locale กับ workshop_id ถ้ามี ใช้รหัสคงที่ เก็บ page view ของปลายทางแยก ไม่ส่งข้อความ ปลายทาง mailto หรือ query ดิบ
2. ถ้าเลือก GA4 ให้ตรวจ page_view อัตโนมัติและพารามิเตอร์ที่ส่งจริงใน DebugView ก่อนเพิ่ม event เอง กำหนด custom dimensions เท่าที่ต้องใช้ หลีกเลี่ยง UTM บนลิงก์ภายใน
3. ตัวอย่างข้อมูลทดสอบ A เข้า Home กดสองครั้งถึง Workshop หนึ่งครั้ง B เข้า Home อย่างเดียว C เข้า Workshop โดยตรง ผลคือ 1/2 หรือ 50% คลิก 2 ครั้ง ห้ามอ้างตัวเลขนี้เป็นผลจริง

## เกณฑ์ตรวจรับที่เสนอ

- [ ] มีตาราง event, ขอบเขตข้อมูล, วิธีตรวจและรายงานพร้อมตัวตั้ง ตัวหาร ช่วงเวลาและข้อจำกัด
- [ ] ทดสอบคลิกไอคอนในปุ่ม คีย์บอร์ด เปิดแท็บใหม่ ย้อนกลับ และ refresh ไม่ยิงซ้ำจาก handler ซ้อน
- [ ] เมื่อปิดการติดตาม ลิงก์ยังทำงาน ตรวจ network ไม่มีข้อมูลนอกขอบเขตและแยก preview/admin จาก production
- [ ] รัน `npm run build && npm test` แล้วแนบผลพร้อมข้อจำกัด

## ตัวอย่างสำหรับทดสอบ

ตัวอย่างข้อมูลขั้นต่ำที่เสนอให้ใช้กับตัวรับจำลองก่อนเลือกผู้ให้บริการ

```json
{"event":"workshop_click","placement":"process","locale":"th"}
```

| การกระทำ | คลิก | เข้าถึงจาก Home |
| --- | --- | --- |
| กดแล้วปิดก่อนหน้าปลายทางโหลด | 1 | 0 |
| กดแล้ว reload ปลายทาง | 1 | 1 |
| เปิด Workshop โดยตรง | 0 | 0 |
| คลิก anchor ภายใน Workshop | 0 | 0 |

ทดสอบแยก session ต่อแถว หากต้องการวัด CTR รายตำแหน่ง ต้องมีจำนวนผู้เห็นแต่ละตำแหน่งเป็นฐานด้วย สัดส่วนคลิกทั้งหมดต่อจุดใช้แทน CTR ไม่ได้

## แหล่งอ้างอิง

[GA4 events & DebugView](https://developers.google.com/analytics/devguides/collection/ga4/events) · [GA4 parameters](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters)

สกิลใน repo · [$analytics](../../.agents/skills/analytics/SKILL.md) · [$conversion-tracking](../../.agents/skills/conversion-tracking/SKILL.md)

เริ่มด้วย `$grill-with-docs issue 3` ตรวจข้อเท็จจริงจากโค้ดล่าสุด ถามเฉพาะเรื่องที่ยังเปิดอยู่ บันทึกข้อสรุปและปรับ checklist ก่อน implement เมื่อผู้ใช้ยืนยันแล้ว
