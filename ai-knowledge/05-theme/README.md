# Theme · รองรับ Light, Dark และ System โดยคงสีแบรนด์

[กลับสารบัญ](../README.md) · [GitHub #6](https://github.com/uxacademy/uxacademy.github.io/issues/6)

อ่านเนื้อหาและหาปุ่ม Workshop ได้ชัดในทุกธีม โดยรักษาภาพประกอบและหน้าจอสาธิตเดิม

## จุดเริ่มต้น

[DESIGN.md](../../DESIGN.md) กำหนดสีตามหน้าที่พร้อมค่ามืดชุดร่างใน global.css แล้ว ดูทั้งสองชุดได้ที่ /admin/design/ เว็บยังตั้ง color-scheme:light ส่วน .dark ใช้ค่ามืดเฉพาะพื้นกรมท่า เช่น footer Home กับ Workshop ใช้สีตามหน้าที่แล้ว หน้าที่เหลืออยู่ในรายการ notYet ของ check-dist ภาพ SVG เส้นหมึกยังไม่ได้ทดสอบบนพื้นมืด ส่วน StageShow มี data-theme ของตัวเอง หลายจุดใช้สีตรงใน scoped CSS และ SVG การสลับค่าสีแบรนด์ทั้งชุดอาจทำให้โลโก้หรือเดโมกลืนพื้น

[src/styles/global.css](../../src/styles/global.css) · [src/layouts/Base.astro](../../src/layouts/Base.astro) · [src/pages/index.astro](../../src/pages/index.astro) · [src/pages/workshop.astro](../../src/pages/workshop.astro) · [src/components/booking/Booking.astro](../../src/components/booking/Booking.astro) · [src/stageshow/kit/stage.css](../../src/stageshow/kit/stage.css) · [src/stageshow/REHEARSAL.md](../../src/stageshow/REHEARSAL.md) · [docs/review/README.md](../../docs/review/README.md)

**งานที่เกี่ยวข้อง** — ทำคู่กับ #4 ได้ ตกลงพื้นที่เมนูร่วมกันและส่งชุดภาพไป #7

## คำถามสำหรับ grill พร้อมข้อเสนอเบื้องต้น

1. เริ่มจาก System แล้วจำ Light หรือ Dark ที่เลือกเองดีไหม? แนะนำให้กลับไปตามระบบได้เสมอ
2. ต้องการให้เดโมและภาพแบรนด์เปลี่ยนตามเว็บหรือไม่? แนะนำคงสีในเดโมแล้วปรับพื้นรอบภาพ
3. วางตัวเลือกตรงไหนเมื่อมีสวิตช์ภาษาด้วย? แนะนำลองใน header ที่ 375 px ก่อนตัดสินใจ

## แนวทางทดลองหลังตกลงขอบเขต

1. แยกสีพื้น ข้อความ เส้น ลิงก์ ปุ่ม และ focus ตามหน้าที่ อ้างกลับไปยังค่าสีแบรนด์ ย้ายทีละส่วน เริ่ม Base, Home และ Workshop
2. ทดลอง html[data-color-mode] เพื่อไม่ชน .dark กับ data-theme ใช้ prefers-color-scheme เมื่อยังไม่เลือกและ color-scheme ให้ control ของ browser ปรับตามธีมที่แสดง
3. อ่านค่าที่บันทึกก่อนวาดหน้า รองรับ storage ที่ใช้ไม่ได้และ JS ปิด ทดสอบสลับ OS ระหว่างเปิดหน้าเมื่อเป็น System วัด contrast บนพื้นจริง ข้อความทั่วไป 4.5 ต่อ 1 และขนาดใหญ่ตาม WCAG 3 ต่อ 1

## เกณฑ์ตรวจรับที่เสนอ

- [ ] ทดสอบ System ทั้ง OS สว่างและมืด เลือกเองแล้ว reload เปลี่ยนหน้า และกลับ System ได้โดยไม่กะพริบผิดธีม
- [ ] คีย์บอร์ดเข้าถึงได้ มีชื่อและสถานะที่โปรแกรมอ่านจอเข้าใจ ตรวจ focus และ CTA ทุกพื้น
- [ ] เทียบภาพ 375 และ 1440 px ทั้งสองภาษาเมื่อมีจริง รวมเกมจองบัตร โลโก้ footer และเดโมสายอาชีพ
- [ ] รัน `npm run build && npm test` แล้วแนบผลพร้อมข้อจำกัด

## ตัวอย่างสำหรับทดสอบ

| ค่าที่เลือก | OS | สิ่งที่ควรเห็นตามข้อเสนอ |
| --- | --- | --- |
| ไม่เคยเลือก | dark | dark ตั้งแต่โหลด |
| light | dark | light แม้เปลี่ยนหน้า |
| dark | light | dark แม้ reload |
| system | light → dark | เปลี่ยนตามทันที |
| บันทึกค่าไม่ได้ | ใด ๆ | ยังใช้งานและเปลี่ยนธีมในหน้านี้ได้ |

ตรวจสีตัวอักษรบนพื้น mint และ honey แยกจากสีบนพื้นหลัก รวมทั้ง focus บนปุ่มที่อยู่ใน footer สีเข้ม

## แหล่งอ้างอิง

[MDN prefers-color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) · [MDN color-scheme](https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme) · [WCAG 2.2 contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

เริ่มด้วย `$grill-with-docs issue 6` ตรวจข้อเท็จจริงจากโค้ดล่าสุด ถามเฉพาะเรื่องที่ยังเปิดอยู่ บันทึกข้อสรุปและปรับ checklist ก่อน implement เมื่อผู้ใช้ยืนยันแล้ว
