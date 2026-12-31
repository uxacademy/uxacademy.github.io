---
version: alpha
name: UX Academy
description: ระบบหน้าตาของหน้าเว็บสาธารณะ uxacademy.in.th
colors:
  primary: "#002A4A"
  navy: "#002A4A"
  ink: "#292526"
  paper: "#FAF7F6"
  coral: "#FF7154"
  mint: "#78CBBB"
  sky: "#69B6D1"
  honey: "#F6BD50"
  light:
    surface: "#FAF7F6"
    surface-raised: "#FFFFFF"
    surface-quiet: "#EDF5F7"
    coral-t: "#FFC2B5"
    mint-t: "#C2E8E0"
    sky-t: "#BFE0EC"
    honey-t: "#FBE0A8"
    text: "#002A4A"
    outline: "#292526"
    line: "#002A4A2E"
    action: "#002A4A"
    action-hover: "#0B4270"
    on-action: "#FFFFFF"
  dark:
    surface: "#001B30"
    surface-raised: "#0B3A5C"
    surface-quiet: "#06263F"
    coral-t: "#371815"
    mint-t: "#092320"
    sky-t: "#0B2230"
    honey-t: "#00131B"
    text: "#FAF7F6"
    outline: "#FAF7F6"
    line: "#FAF7F633"
    action: "#FAF7F6"
    action-hover: "#FFFFFF"
    on-action: "#002A4A"
typography:
  label:
    fontFamily: Sarabun
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0.02em
  small:
    fontFamily: Sarabun
    fontSize: 1rem
    lineHeight: 1.6
  body:
    fontFamily: Sarabun
    fontSize: 1.125rem
    lineHeight: 1.75
  lead:
    fontFamily: Sarabun
    fontSize: 1.375rem
    lineHeight: 1.75
  title-s:
    fontFamily: Plex
    fontSize: 1.6875rem
    fontWeight: 700
    lineHeight: 1.3
  title-m:
    fontFamily: Plex
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.3
  section:
    fontFamily: Plex
    fontSize: 3.25rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.02em
  page:
    fontFamily: Plex
    fontSize: 3.75rem
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.02em
  display:
    fontFamily: Plex
    fontSize: 4.5rem
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.035em
  note:
    fontFamily: Itim
    lineHeight: 1.45
rounded:
  s: 8px
  m: 12px
  l: 24px
  pill: 40px
spacing:
  xs: 8px
  s: 16px
  m: 24px
  l: 48px
  xl: 112px
components:
  button:
    backgroundColor: "{colors.light.action}"
    textColor: "{colors.light.on-action}"
    rounded: "{rounded.pill}"
    padding: 12px
    height: 48px
  button-hover:
    backgroundColor: "{colors.light.action-hover}"
    textColor: "{colors.light.on-action}"
  button-dark:
    backgroundColor: "{colors.dark.action}"
    textColor: "{colors.dark.on-action}"
  page-light:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.text}"
  page-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.text}"
  band-navy:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.dark.text}"
  tone-coral:
    backgroundColor: "{colors.light.coral-t}"
    textColor: "{colors.light.text}"
  tone-mint:
    backgroundColor: "{colors.light.mint-t}"
    textColor: "{colors.light.text}"
  tone-sky:
    backgroundColor: "{colors.light.sky-t}"
    textColor: "{colors.light.text}"
  tone-honey:
    backgroundColor: "{colors.light.honey-t}"
    textColor: "{colors.light.text}"
  tone-coral-dark:
    backgroundColor: "{colors.dark.coral-t}"
    textColor: "{colors.dark.text}"
  tone-mint-dark:
    backgroundColor: "{colors.dark.mint-t}"
    textColor: "{colors.dark.text}"
  tone-sky-dark:
    backgroundColor: "{colors.dark.sky-t}"
    textColor: "{colors.dark.text}"
  tone-honey-dark:
    backgroundColor: "{colors.dark.honey-t}"
    textColor: "{colors.dark.text}"
---

# UX Academy

## Overview

เว็บให้ความรู้สึกเหมือนเพื่อนที่เก่งกว่านั่งวาดอธิบายให้ฟังบนกระดาษ พื้นอุ่น ตัวหนังสือสีกรมท่า พื้นที่ว่างเยอะ และแต้มสีเฉพาะจุดที่อยากให้มอง

ค่าจริงอยู่ใน `src/styles/global.css` ส่วนหัวของไฟล์นี้คัดลอกมาให้เครื่องมืออ่าน แก้ค่าไหนต้องแก้ทั้งสองที่ ถ้าไม่ตรงกัน `npm test` จะไม่ผ่าน

ใช้กับหน้าเว็บสาธารณะ ไม่รวมจอสาธิตใน `src/stageshow/` และ `src/components/booking/` โฆษณาจำลองใน `/admin/ads/` และภาพประกอบเฉพาะหน้า เรื่องโลโก้ ตัวละคร และน้ำเสียงอยู่ใน `.agents/skills/uxacademy/references/`

## Colors

เลือกสีจากหน้าที่ก่อน ใช้ `var(--ชื่อ)` เสมอ

| ต้องการ | ใช้ |
| --- | --- |
| พื้นหน้า | `--surface` |
| กล่องที่ลอยจากพื้น | `--surface-raised` |
| พื้น section แบบเบา | `--surface-quiet` |
| พื้น section หรือไฮไลต์แบบมีสี | `--coral-t` `--mint-t` `--sky-t` `--honey-t` |
| ตัวหนังสือ | `--text` |
| เส้นหนาให้เข้ากับลายเส้นภาพวาด | `--outline` |
| เส้นคั่นบาง | `--line` |
| ปุ่มหลัก | `--action` `--action-hover` `--on-action` |

สีแบรนด์ `--coral` `--mint` `--sky` `--honey` ไม่เปลี่ยนตามธีม ใช้กับเส้นเน้น ขีดเส้นใต้ และรูปทรง ห้ามใช้เป็นสีตัวหนังสือบนพื้นสว่าง เพราะอ่านไม่ออก (coral บนพื้นกระดาษได้เพียง 2.5:1) บนพื้นกรมท่าใช้ได้

ตัวหนังสือบนพื้นสีแบรนด์เต็มสีใช้ `--navy` ส่วนบน `-t` ใช้ `--text`

หน้าสาธารณะตามธีมของเครื่อง หรือธีมที่ผู้เข้าชมเลือก ใช้สีตามหน้าที่แล้วได้ทั้งสองธีมเอง ในธีมมืด `-t` เข้มใกล้พื้นหน้ามาก จึงใช้เป็นบรรยากาศ ไม่ใช้เป็นสัญญาณเดียวที่บอกขอบเขตหรือความหมาย

| ต้องการ | ใช้ |
| --- | --- |
| พื้นกรมท่าทั้งสองธีม | class `dark` |
| จอสาธิตที่คงสว่างทั้งสองธีม | class `light` |
| ภาพที่มีตัวหนังสือลอยอยู่นอกกล่อง | class `on-paper` วางบนแผ่นกระดาษเฉพาะธีมมืด |

ภาพตัวละครได้ขอบสีกระดาษเองในธีมมืด กติกาและเหตุผลอยู่ใน [theme.md](ai-knowledge/theme.md)

### เปลี่ยนค่าสี

เปลี่ยนค่าของตัวแปรมีผลทุกหน้า ให้ผู้ใช้ยืนยันก่อน

1. แก้ `src/styles/global.css` ค่าใน `light-dark()` เรียงสว่างก่อนมืด
2. แก้ค่าเดียวกันในส่วนหัวของไฟล์นี้ ใต้ `light` หรือ `dark` ส่วนสีแบรนด์อยู่ชั้นนอกและมีค่าเดียว
3. ถ้าเป็นสีแบรนด์ ค้นรหัสสีเดิมทั้ง repo ด้วย เช่น `grep -rnil "FF7154" src public docs .agents/skills/ux* *.md` navy, ink และ paper เขียนซ้ำเป็นรหัสสีใน `--text` `--action` `--outline` `--surface` และตัวอื่น ต้องแก้ทุกตัว และ `primary` ในส่วนหัวต้องเท่ากับ `navy` ภาพ SVG ฝังสีไว้ในไฟล์ และ `npm test` ไม่ได้ตรวจภาพ
4. ตัวหนังสือกับพื้นต้องได้อย่างน้อย 4.5:1 ทั้งสองธีม `npm test` ตรวจเฉพาะคู่สีใน `components` ของส่วนหัว คู่อื่น เช่น `--text` บน `--surface-quiet` ต้องคำนวณเอง

## Typography

ใช้สามฟอนต์ แบ่งตามหน้าที่ `--title` (IBM Plex Sans Thai ใน CSS ชื่อ `Plex` น้ำหนัก 700) สำหรับหัวข้อ `h1` ถึง `h3` และตัวเลขหรือคำโปรยขนาดหัวข้อ `--body` (Sarabun มีหัว อ่านง่ายเมื่อตัวเล็ก) สำหรับที่เหลือทั้งหมด รวมหัวเล็ก ปุ่ม และเมนู และ `--note` (Itim ผ่าน class `note`) สำหรับเสียงพูด คำถามชวนคิด และคำกำกับสั้น ๆ ห้ามใช้ Itim กับเนื้อหายาว

`global.css` เปิด `font-feature-settings:'calt'` ไว้ทั้งเว็บ ห้ามลบหรือตั้งทับ ถ้าปิด ไม้เอกและไม้โทของ Plex จะชนสระบนในคำอย่าง "ที่" เมื่อบีบระยะตัวอักษร

ขนาดในส่วนหัวไฟล์คือขนาดสูงสุด ตัวที่มีช่วงจะย่อตามความกว้างจอ

| ใช้กับ | ค่า | ช่วง (px) |
| --- | --- | --- |
| หัวเล็กเหนือหัวข้อ, หมายเหตุท้ายหน้า | `--text-label` | 14 |
| คำอธิบายรอง | `--text-small` | 16 |
| เนื้อหา (ค่าเริ่มต้น) | `--text-body` | 18 |
| เนื้อหานำใต้หัวข้อ | `--text-lead` | 19–22 |
| หัวข้อในการ์ด (`h3`) | `--text-title-s` | 22–27 |
| หัวข้อย่อยขนาดกลาง | `--text-title-m` | 26–40 |
| หัวข้อ section (`h2`) | `--text-section` | 30–52 |
| หัวข้อหน้า (`h1`) | `--text-page` | 34–60 |
| ข้อความเปิดเรื่องภาษาอังกฤษสั้น ๆ | `--text-display` | 28–72 |

หัวเล็กภาษาอังกฤษล้วนใส่ `lang="en"` แล้วตัวอักษรจะถ่างออกเอง ภาษาไทยไม่ถ่าง `h2` ต้องอ่านรู้เรื่องโดยไม่พึ่งหัวเล็ก ครอบวลีสั้นที่ไม่ควรถูกตัดกลางด้วย `<span class="keep">`

`h1` `h2` `h3` ได้ขนาดเองแล้ว ไม่ต้องตั้งซ้ำ ใช้ `em` ได้เมื่อต้องการให้ชิ้นหนึ่งย่อตามข้อความรอบตัว และ `cqi` เมื่อข้อความซ้อนบนภาพ

## Layout

ครอบเนื้อหาด้วย `.wrap` (กว้างไม่เกิน 1240px) ระยะมี `--space-xs` 8, `--space-s` 16, `--space-m` 24, `--space-l` 28–48 (ระหว่างหัว section กับเนื้อหา) และ `--space-xl` 56–112 (บนล่างของ section)

จุดเปลี่ยนเป็นมือถือคือ `max-width:760px` ส่วน layout สองคอลัมน์ยุบตั้งแต่ `max-width:960px` ทุกหน้าต้องไม่มีการเลื่อนแนวนอนที่ 375, 820, 1024 และ 1280px และปุ่มหรือลิงก์เดี่ยวสูงอย่างน้อย 44px

footer มีระยะบนของตัวเองแล้ว ถ้า section สุดท้ายเป็นพื้นกระดาษ ให้ตัด `padding-bottom` ของ `.band` ออก

### แบบหน้า

| แบบ | ใช้กับ | ลำดับส่วน | ไฟล์ตัวอย่าง |
| --- | --- | --- | --- |
| หน้าข้อความ | `/privacy/` | `.wrap.narrow` ครอบทั้งหน้า → หัวหน้า → `<section>` ที่มี `h2` กับย่อหน้าหรือรายการ เรียงตามคำถามที่คนอยากรู้ ไม่มีการ์ดหรือปุ่ม | `src/pages/privacy.astro` |
| หน้ารายการ | `/workshop/`, `/contact/` | หัวหน้า → `<ol>` ของตัวเลือก แต่ละข้อมี `id` ชื่อ รายละเอียด ข้อความตัวอย่าง และปุ่มติดต่อ `Inquiry` → `LineQr` รายการมาจากข้อมูล ไม่เขียนซ้ำทีละใบ | `src/pages/workshop.astro` |
| หน้าแรก | `/` | เปิดเรื่องและปุ่มหลัก → 01 ลองเป็นผู้ใช้ → 02 UX คืออะไร → 03 กระบวนการ → 04 จักรวาล UX และเครื่องมือ → 05 Anyone can build → 06 เลือกเวิร์กช็อป (`#course`) | `src/pages/index.astro` |
| หน้าสายงาน | `/for/*` | `Opening` → เรื่องเล่าที่มี `id="story"` → `Ending` กำหนดแค่ส่วนเปิดและส่วนจบ ตรงกลางเล่าต่างกันตามอาชีพ | `src/components/landing/Opening.astro`, `src/components/landing/Ending.astro` |
| บทความ | บทความเดิม 17 เรื่อง | วันที่และผู้เขียน → `h1` → คำเตือนว่าเขียนนานแล้ว → เนื้อหา → ลิงก์กลับ Blog | `src/pages/[...path].astro` สร้างให้ทุกเรื่อง |

หน้าใหม่เริ่มจากหน้าข้อความหรือหน้ารายการ หน้าแรกมีหน้าเดียว ไม่ใช้เป็นแม่แบบ ส่วน `/blog/`, `/brand/` และ 404 จัดหน้าเฉพาะของตัวเอง ขั้นตอนเพิ่ม แก้ และลบหน้าอยู่ใน [README.md](README.md#เพิ่ม-แก้-หรือลบหน้า)

## Elevation & Depth

แยกชั้นด้วยสีพื้นและเส้น ไม่ใช้เงากับส่วนของหน้าเว็บ

## Shapes

`--radius-pill` ใช้กับปุ่ม `--radius-l` ใช้กับกล่องใหญ่ `--radius-m` ใช้กับกล่องเล็กและช่องกรอก `--radius-s` ใช้กับของชิ้นเล็กในกล่อง เส้นคั่นหนา 1px เส้นบนการ์ด 3px และกรอบที่เข้าคู่กับภาพวาด 4px

## Components

ดูของจริงที่ `/admin/design/` และดูการประกอบทั้งหน้าจากไฟล์ตัวอย่างใน[แบบหน้า](#แบบหน้า)

- **ปุ่ม** `.button` คือสิ่งที่อยากให้ทำที่สุด ใช้หนึ่งปุ่มต่อหนึ่ง section `.button.secondary` คือทางเลือกที่อยู่คู่กัน ใช้ `.button` พาไปส่วนสอบถามในหน้าเดิมได้ถ้านั่นคือเป้าหมายของหน้า
- **ลิงก์เดี่ยว** `.text-link` ใส่ไอคอนจาก `@lucide/astro` ได้ ลูกศรขวาหมายถึงไปหน้าอื่น ลูกศรลงหมายถึงเลื่อนในหน้าเดิม
- **หัวหน้า** `<header class="page-head">` มี `.eyebrow` ตามด้วย `h1` และ `.lead`
- **หัว section** `@src/components/SectionHead.astro` รับ `title` `eyebrow` `center` `id` และเนื้อหานำใน slot
- **แถบ section** `<section class="band">` ใส่ `tone-quiet` `tone-coral` `tone-mint` `tone-sky` `tone-honey` หรือ `dark` เมื่อต้องการสีพื้น
- **การ์ด** `<ul class="card-grid">` ครอบ `<li class="card">` เรียงสามคอลัมน์และเหลือหนึ่งบนมือถือ เปลี่ยนสีเส้นบนด้วย `border-color` ถ้ามีสองชิ้นใช้ `.split` แทน `.card-grid` ใส่ `.card` ในรายการแนวตั้งได้
- **สองคอลัมน์** `.split` แบ่งครึ่งและเหลือหนึ่งเมื่อจอไม่เกิน 960px ใช้กับข้อความคู่ภาพ หรือเรื่องสองฝั่ง ปรับสัดส่วนด้วย `grid-template-columns` ในหน้าได้ แต่ต้องคืนเป็นคอลัมน์เดียวที่ 960px ยกเว้นข้อความคู่ภาพเล็ก คงสองคอลัมน์ได้ถึง 760px
- **ข้อความตัวอย่าง** `<blockquote class="quote">` สำหรับคำพูดหรือข้อความที่ให้คนนำไปส่ง

```astro
<section class="band tone-honey">
  <div class="wrap">
    <SectionHead eyebrow="02 / หัวเล็ก" title="หัวข้อ">เนื้อหานำหนึ่งถึงสองประโยค</SectionHead>
    <ul class="card-grid">
      <li class="card"><h3>หัวข้อการ์ด</h3><p>เนื้อหา</p></li>
    </ul>
  </div>
</section>
```

## Do's and Don'ts

- ทำ: เริ่มจากส่วนประกอบข้างบน เขียน CSS เฉพาะหน้าเมื่อเป็นการจัดวางที่ไม่มีใครใช้ซ้ำ
- ทำ: สลับพื้นสีกับพื้นกระดาษ เว้นให้มีพื้นกระดาษคั่นเมื่อเล่าเรื่องใหม่
- ทำ: ใช้ภาพจาก `public/brand/` เมื่อช่วยให้เข้าใจ หนึ่งภาพต่อหนึ่งเรื่อง ดูท่าทั้งหมดที่ `/admin/brand/character/` ไฟล์ใน `cast/` มีขอบว่างรอบตัว เผื่อขนาดให้ใหญ่กว่าที่คิด
- อย่า: เขียนรหัสสีหรือขนาดตัวอักษรเองในหน้าเว็บ `npm test` จะไม่ผ่าน
- อย่า: เพิ่มฟอนต์ เงา หรือ gradient
- อย่า: สร้างส่วนประกอบกลางใหม่ก่อนมีสองหน้าที่ใช้จริง
