# uxacademy.in.th (Astro)

เว็บ UX Academy ภาษาไทย และหน้าอังกฤษใน `/en/` สร้างแบบ static ด้วย Astro + TypeScript
เว็บ Jekyll เดิมเก็บไว้ที่ branch `jekyll`

[คู่มือสำหรับ AI](AGENTS.md) · [Design system](DESIGN.md) · [คลังความรู้](ai-knowledge/index.md) · [คำศัพท์ UX Academy](GLOSSARY.md)

## เปิดดูในเครื่อง

```bash
npm install
npm run dev
npm run build    # ตรวจ type แล้ว build ลง dist/
npm test         # ตรวจ dist: URL ที่ต้องคงไว้ + ลิงก์ภายในเสีย
npm run preview  # เปิด dist/ ดูเหมือนเว็บจริง
```

## มีหน้าอะไรบ้าง

| URL | มีไว้ทำอะไร | ไฟล์ |
| --- | --- | --- |
| `/` | ให้ลองเป็นผู้ใช้ผ่านหน้าจองบัตร จนเห็นว่า UX คืออะไร แล้วพาไปเลือกเวิร์กช็อป | `src/pages/index.astro` |
| `/workshop/` | เทียบเวิร์กช็อปทั้งสาม แล้วส่งข้อความสอบถาม | `src/pages/workshop.astro` |
| `/contact/` | เลือกเรื่องที่อยากคุย (รายบุคคล อบรมภายใน โครงการ) พร้อมข้อความตัวอย่าง | `src/pages/contact.astro` |
| `/privacy/` | บอกว่าเว็บเก็บข้อมูลอะไร และเปลี่ยนใจได้อย่างไร | `src/pages/privacy.astro` |
| `/en/`, `/en/workshop/`, `/en/contact/`, `/en/privacy/` | หน้าไทยที่ชื่อตรงกัน เป็นภาษาอังกฤษ | `src/pages/en/` เรียกไฟล์ไทยมาใช้ |
| `/for/hrd/`, `/for/sales-marketing/`, `/for/procurement/` | รับคนที่มาจากโฆษณาของแต่ละสายงาน แล้วพาไป Anyone Can Build | `src/pages/for/` |
| `/blog/`, `/blog/page2/` | เลือกอ่านบทความบน Medium และคลังบทความเดิม | `src/pages/blog/` |
| บทความเดิม 17 เรื่อง | ให้ลิงก์เก่ายังเปิดอ่านได้ | `src/pages/[...path].astro` อ่านจาก `src/content/posts/` |
| `/brand/` | ให้สื่อและผู้สนับสนุนดาวน์โหลดโลโก้และดูวิธีใช้ | `src/pages/brand.astro` |
| `/brand/templates/…`, `/brand/examples/…` | แม่แบบและตัวอย่างงานแบรนด์ให้ทีมเปิดใช้ ไม่ขึ้นผลค้นหา | HTML ใน `public/brand/` |
| หน้า 404 | พาคนที่หลงมากลับไปหน้าหลัก | `src/pages/404.astro` |
| `/admin/…` | หน้าภายในของทีม: แบรนด์ design system โฆษณาจำลอง และจอแอป ไม่ขึ้นผลค้นหา | `src/pages/admin/` |

`src/pages/workshop/_anyone-can-build.astro` เป็นร่างที่ยังไม่เผยแพร่

## เพิ่ม แก้ หรือลบหน้า

ทุกงานจบด้วย[การตรวจก่อนส่ง](AGENTS.md#ตรวจก่อนส่ง)

### เพิ่มหน้า

หน้า `/for/*` ทำเนื้อหาตาม [landing-page-lessons.md](ai-knowledge/landing-pages/landing-page-lessons.md) ก่อน แล้วทำข้อ 2–6 ด้วย ส่วนหน้าใน `/admin/` ทำตามไฟล์นั้นอย่างเดียว

1. เลือก[แบบหน้า](DESIGN.md#แบบหน้า) แล้วสร้าง `src/pages/<ชื่อ>.astro` ครอบด้วย `Base` ใส่ `title` และ `description` เมนู footer แถบคุกกี้ และธีมมากับ `Base` แล้ว ถ้ายังไม่พร้อมเผยแพร่ ให้ขึ้นต้นชื่อไฟล์ด้วย `_` ซึ่งจะเปิดดูใน `npm run dev` ไม่ได้ด้วย ต้องเอา `_` ออกชั่วคราวตอนตรวจ
2. ใช้สีและขนาดจาก [DESIGN.md](DESIGN.md) ถ้ามีภาพใหม่ ดู[วิธีให้ภาพอ่านออกในธีมมืด](ai-knowledge/theme.md#เพิ่มภาพหรือหน้าใหม่)
3. ทำทางเข้า `NAV` ใน `src/data/site.ts` ขึ้นทั้งเมนู footer และหน้า 404 ส่วน `FOR` ขึ้นเฉพาะ footer หรือวางลิงก์ในหน้าที่เกี่ยวข้อง
4. เพิ่ม URL ใน `must` ของ `scripts/check-dist.mjs` ในตารางข้างบน และในช่อง "ใช้กับ" ของแบบหน้าใน DESIGN.md
5. ถ้ามีภาษาอังกฤษ ทำตาม[ขั้นตอนเพิ่มหน้าอังกฤษ](ai-knowledge/i18n.md#เพิ่มหน้าอังกฤษ) ถ้ายังไม่มี ลิงก์จากหน้าอังกฤษมาหน้านี้ต้องมีคำว่า "(in Thai)" ซึ่ง `NAV` กับ `FOR` ใส่ให้เอง
6. ถ้าต้องการภาพแชร์ของตัวเอง ดู [seo.md](ai-knowledge/seo.md#ภาพแชร์)

### แก้หน้า

- หาไฟล์จากตาราง[แก้ข้อมูลที่ไหน](#แก้ข้อมูลที่ไหน) หน้าที่มีสองภาษา ข้อความเกือบทั้งหมดอยู่ใน `src/i18n/` และ `src/data/workshops.ts` เหลือคำอังกฤษที่ใช้ร่วมกันในไฟล์ `.astro` ข้อเท็จจริงต้องแก้ทั้งสองภาษาพร้อมกัน
- เปลี่ยนสีของชิ้นใดชิ้นหนึ่ง ให้เปลี่ยนไปใช้ตัวแปรอื่นใน DESIGN.md ถ้าจะเปลี่ยนค่าของสีเอง มีผลทั้งเว็บ ดู[วิธีเปลี่ยนค่าสี](DESIGN.md#เปลี่ยนค่าสี)
- ถ้าแก้ข้อความที่ยกเป็นตัวอย่างใน [voice.md](.agents/skills/uxacademy/references/voice.md#ข้อความบนหน้าเว็บ) ให้แก้ที่นั่นด้วย
- คง URL และ `id` ที่มีอยู่ เพราะอาจมีคนแชร์ลิงก์ไปแล้ว ถ้าจำเป็นต้องเปลี่ยน URL ให้ถือเป็นการเพิ่มหน้าใหม่และลบหน้าเก่า
- แก้หน้าแรกให้อ่าน[เรื่องจุดกด](ai-knowledge/analytics.md#จุดกดบนหน้าแรก)ก่อน แก้หน้าความเป็นส่วนตัวต้องให้ผู้รับผิดชอบ PDPA ตรวจ

### ลบหน้า

หน้าที่เผยแพร่แล้ว ให้ผู้ใช้ยืนยันก่อน เพราะลิงก์ที่แชร์ไว้จะตอบ 404 ทันที ห้ามลบ URL ที่ตาราง[แผนรักษา URL เดิม](#แผนรักษา-url-เดิม)บอกให้คงไว้ รวมถึงบทความเดิมทั้ง 17 เรื่อง `npm test` ตรวจ URL บทความแค่บางเรื่อง จึงผ่านได้แม้บทความหาย ส่วน `/privacy/` ผูกกับ GA4 ให้ทำตาม[วิธีปิด GA4](ai-knowledge/analytics.md#ปิด-ga4)

1. ค้นว่าใครอ้างถึงหน้านี้ เช่น `grep -rnF "/contact/" src scripts docs ai-knowledge .agents/skills/ux* *.md` แล้วแก้ทุกจุด ลิงก์ใน footer มีทั้งใน `NAV` กับ `FOR` ของ `src/data/site.ts` และที่เขียนตรงใน `src/layouts/Base.astro` ซึ่งชื่อลิงก์อยู่ใน `src/i18n/common.ts` ถ้าลบ `/brand/` ผลค้นหาส่วนใหญ่เป็นไฟล์ใน `public/brand/` หรือ `/admin/brand/` ไม่ใช่หน้านี้
2. ลบไฟล์ใน `src/pages/` ถ้ามีภาษาอังกฤษ ลบไฟล์ใน `src/pages/en/` พร้อมกัน เพราะเรียกไฟล์ไทยอยู่ และเอา URL ออกจาก `TRANSLATED` ใน `src/i18n/index.ts`
3. ลบ component ข้อความใน `src/i18n/` ข้อมูล และภาพที่ไม่มีหน้าอื่นใช้แล้ว ยกเว้นไฟล์ใน `public/brand/` และ `public/fonts/` ซึ่งเป็นของกลาง
4. ใน `scripts/check-dist.mjs` เอา URL ออกจาก `must` ถ้ามีภาษาอังกฤษ เอาออกจาก `bilingual` และรายชื่อไฟล์ข้อความด้วย หน้าแรก `/workshop/` และ `/contact/` มีการตรวจเฉพาะของตัวเองในไฟล์นี้อีก ให้ค้นชื่อหน้าทั้งไฟล์
5. ลบแถวในตารางหน้า ถ้าเคยเผยแพร่ ให้เพิ่มแถวในแผนรักษา URL เดิมว่าลบแล้ว
6. `npm test` หาลิงก์เสียได้ แต่ส่วน `#` ตรวจเฉพาะลิงก์ไป `/workshop/#…` ที่เหลือให้ค้นเอง

## แก้ข้อมูลที่ไหน

| เรื่อง | ไฟล์ |
| --- | --- |
| การ์ดเวิร์กช็อป 3 รายการทั้งสองภาษาและภาพ Many Minds | `src/data/workshops.ts` และ `public/brand/courses/many/` |
| บทความและภาพแรกจากฟีด Medium | `src/data/articles.ts` และ `public/images/medium/` |
| ข้อความสองภาษาของ Home, Workshop, Contact, Privacy เมนู footer และแถบคุกกี้ | `src/i18n/*.ts` คำแปลในภาพบทเรียนอยู่ที่ `src/i18n/art.ts` วิธีเพิ่มหน้าอังกฤษอยู่ใน `ai-knowledge/i18n.md` |
| LINE อีเมล เมนู ลิงก์ Medium | `src/data/site.ts` |
| รหัส GA4 แถบขอความยินยอม และหน้าความเป็นส่วนตัว | `src/data/site.ts`, `src/components/Analytics.astro`, `src/i18n/privacy.ts` รายละเอียดอยู่ใน `ai-knowledge/analytics.md` |
| ธีมสว่าง มืด และตัวเลือกธีมใน footer | `src/styles/global.css`, `src/components/ThemeSwitch.astro` รายละเอียดอยู่ใน `ai-knowledge/theme.md` |
| ปุ่มติดต่อและข้อความตัวอย่าง | `src/components/Inquiry.astro`, `src/pages/contact.astro`, `src/pages/workshop.astro` |
| ภาพเปิดเรื่องและภาพบทเรียน 10 ภาพ | `public/brand/lesson/` และ `src/components/LessonArt.astro` |
| หน้าจอจองบัตรและเฉลย | `src/components/booking/Booking.astro` |
| แผนภาพศัพท์และตัวอย่างเครื่องมือ | `src/pages/index.astro` และ `src/components/Toolbox.astro` |
| บทความเดิมปี 2557–2558 | `src/content/posts/*.md` |
| ภาพตอนแชร์ลิงก์ | `docs/share/index.html` และ `public/images/share/` วิธีสร้างอยู่ใน `ai-knowledge/seo.md` |
| สี ฟอนต์ ส่วนประกอบกลาง | `src/styles/global.css` วิธีใช้อยู่ใน `DESIGN.md` ดูของจริงที่ `/admin/design/` |
| โลโก้ ตัวละคร ภาพเล่าเรื่อง แม่แบบ ภาพต้นทาง ฟอนต์ | `public/brand/`, `public/fonts/` |
| กฎแบรนด์ น้ำเสียง Social และการตรวจงาน ที่แสดงใน `/admin/brand/` | `.agents/skills/uxacademy/references/*.md` |
| หน้าโลโก้สำหรับสื่อและผู้สนับสนุน `/brand/` | `src/pages/brand.astro` |
| Skill สำหรับ AI (Claude Code อ่านผ่านลิงก์ `.claude/skills`) | `.agents/skills/` |

repo นี้เป็น public และรหัสหน้า admin แค่ซ่อนเนื้อหาจากคนที่ผ่านมา อย่าใส่ข้อมูลลับหรือข้อมูลส่วนตัวของคนอื่น

## แผนรักษา URL เดิม

| URL เดิม | สถานะในเว็บใหม่ |
| --- | --- |
| `/` | หน้า Home ใหม่ |
| `/#course` | ยังกระโดดได้ ไปที่ส่วน “อยากลองทำอะไรด้วย AI?” ซึ่งมีลิงก์ไป `/workshop/` |
| `/blog/` | หน้า Blog ใหม่ นำด้วยบทความ Medium ต่อด้วยคลังเดิม 10 เรื่องแรก |
| `/blog/page2/` | คงไว้ แสดงคลังเดิมเรื่องที่ 11–17 |
| `/feed.xml` | คงไว้ สร้างจากบทความคลังเดิม 10 เรื่องล่าสุด |
| บทความ 17 เรื่อง เช่น `/study/2015/04/01/question-as-ux/` | คง URL เดิมทุกเรื่อง สร้างจาก `src/content/posts` ด้วยสูตร `/:categories/:year/:month/:day/:title/` (`src/data/legacy.ts`) ไม่ redirect ไปหน้าแรก |
| `/cert/*.pdf`, `/assets/*`, `/images/blog/*` | คง path เดิมใน `public/` |
| `/sitemap.xml` (เดิม 404) | สร้างใหม่เป็น `/sitemap-index.xml` |
| `/live.html`, `/live-admin.html`, `/table.html`, `/schedule.json` | ลบตามที่ตกลง จะตอบ 404 |
| รูปเก่าของหน้า Home เดิมใน `/images/` | ลบ เหลือเฉพาะรูปที่บทความอ้างถึง |

ก่อนเปิดจริง: ดู Search Console หา URL ที่ตกหล่น ตรวจ `blog.uxacademy.in.th` และทดสอบ 200/404 หลัง deploy

## ยังไม่ได้ทำ

- LINE ใช้ @uxacademy ปุ่มเปิดลิงก์ตรง ส่วน QR ใช้ https://lin.ee/ObX8Per ของบัญชีเดียวกัน หากเปลี่ยนบัญชี ให้ปรับ LINE_ID ใน `src/data/site.ts` พร้อมภาพ `public/images/line-uxacademy.png`
- ข้อมูลรอบ สถานที่ และราคาจะอยู่ที่หน้าของแต่ละหลักสูตรในอนาคต

[ภาพหน้าแรก ผลทดสอบ และบันทึกรีวิว](docs/review/README.md)
