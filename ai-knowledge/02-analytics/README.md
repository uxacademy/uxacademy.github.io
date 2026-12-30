# Analytics · วัดการเดินทางจาก Home ไป Workshop

[กลับสารบัญ](../README.md) · [GitHub #3](https://github.com/uxacademy/uxacademy.github.io/issues/3) เป็นต้นฉบับของข้อตกลง ตาราง event การตั้งค่า GA4 และข้อจำกัดของตัวเลข

รู้ว่าคนที่เปิดหน้าแรกไปถึงหน้ารวมเวิร์กช็อปกี่คน และกดจากจุดใด

## ก่อนเผยแพร่

โค้ดเปิดใช้แล้ว ห้าม push ขึ้น `master` จนกว่าจะครบสองข้อแรก

1. ผู้รับผิดชอบ PDPA ตรวจข้อความใน [src/pages/privacy.astro](../../src/pages/privacy.astro) และแถบใน [src/components/Analytics.astro](../../src/components/Analytics.astro)
2. ตั้งค่า GA4 ตามหัวข้อ "ตั้งค่าใน GA4" ใน issue เพราะข้อความใน `/privacy/` อ้างถึงค่าเหล่านั้น และลบกฎสร้าง event เก่า `go_to_eventpop` กับ `go_to_event_brite` ที่ยังส่งตามการเปิดหน้า
3. หลังเผยแพร่ กดยอมรับบนเว็บจริง แล้วตรวจ event ใน DebugView

ถ้าต้องปิด GA4 ให้ลบค่า `GA_ID` ใน [src/data/site.ts](../../src/data/site.ts) เปลี่ยนชื่อ `privacy.astro` เป็น `_privacy.astro` และเอา `/privacy/` ออกจาก `must`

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
