# Analytics · วัดการเดินทางจาก Home ไป Workshop

[กลับสารบัญ](../README.md) · [GitHub #3](https://github.com/uxacademy/uxacademy.github.io/issues/3) เป็นต้นฉบับของข้อตกลง ตาราง event การตั้งค่า GA4 และข้อจำกัดของตัวเลข

รู้ว่าคนที่เปิดหน้าแรกไปถึงหน้ารวมเวิร์กช็อปกี่คน และกดจากจุดใด

## สถานะ

โค้ดพร้อมแล้ว แต่ปิดอยู่ เพราะ `GA_ID` ใน [src/data/site.ts](../../src/data/site.ts) ยังว่าง เว็บจึงไม่แสดงแถบขอความยินยอมและไม่โหลดอะไรจาก Google

## เปิดใช้

1. ให้ผู้รับผิดชอบ PDPA ตรวจข้อความใน [src/pages/_privacy.astro](../../src/pages/_privacy.astro) และแถบใน [src/components/Analytics.astro](../../src/components/Analytics.astro)
2. ตั้งค่า GA4 ตามหัวข้อ "ตั้งค่าใน GA4" ใน issue ให้เสร็จก่อน เพราะข้อความใน `/privacy/` อ้างถึงค่าเหล่านั้น และลบกฎสร้าง event เก่า `go_to_eventpop` กับ `go_to_event_brite` ที่ยังส่งตามการเปิดหน้า
3. ใส่ `GA_ID` เป็น `G-0X33YLFL27` และ `CONTROLLER` ใน `src/data/site.ts`
4. เปลี่ยนชื่อ `_privacy.astro` เป็น `privacy.astro` เพิ่ม `/privacy/` ใน `must` ของ `scripts/check-dist.mjs` แล้วแก้ข้อความที่บอกว่ายังปิดอยู่ในไฟล์นี้, `README.md`, `src/data/site.ts` และหัวไฟล์ `privacy.astro`
5. รัน `npm run build && npm test` ถ้าลืมใส่รหัส ชื่อผู้ควบคุมข้อมูล หรือลืมเปลี่ยนชื่อไฟล์ คำสั่งนี้จะล้ม
6. หลังเผยแพร่ กดยอมรับบนเว็บจริง แล้วตรวจ event ใน DebugView

ทดสอบกับรหัสจริงแล้ว 31 ธันวาคม 2026 โดยดักข้อมูลไว้ไม่ให้เข้าบัญชี `gtag/js` คู่กับ `gtag('config')` ในโค้ดนี้ส่งข้อมูลเหมือน snippet `gtm.js` ที่หน้า GA ให้มา จึงไม่ต้องวาง snippet นั้นเพิ่ม ถ้าวางจะนับก่อนได้รับความยินยอม

## ไฟล์ที่เกี่ยวข้อง

| เรื่อง | ไฟล์ |
| --- | --- |
| แถบขอความยินยอม การโหลด GA และ `workshop_click` | `src/components/Analytics.astro` |
| ชื่อจุดกด `nav` และ `footer` กับปุ่มตั้งค่าคุกกี้ | `src/layouts/Base.astro` |
| ชื่อจุดกดที่เหลือ | `src/pages/index.astro` |
| ตรวจว่าจุดกดครบและไม่โหลด GA ก่อนยินยอม | `scripts/check-dist.mjs` |

เพิ่มจุดกดใหม่ให้ใส่ `data-placement` บนลิงก์ แล้วเพิ่มในรายการของ `scripts/check-dist.mjs` และตารางใน issue ห้ามเปลี่ยนชื่อเดิม รายงานจะขาดช่วง

ตัววัดทำงานเฉพาะบน `uxacademy.in.th` ถ้าจะทดสอบในเครื่อง ให้เปิด Chrome ด้วย `--host-resolver-rules` ชี้โดเมนนี้มาที่เครื่อง และดักคำขอไป Google ไว้ จะได้ไม่ปนข้อมูลจริง

สกิลใน repo · [$analytics](../../.agents/skills/analytics/SKILL.md) · [$conversion-tracking](../../.agents/skills/conversion-tracking/SKILL.md)
