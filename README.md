# uxacademy.in.th (Astro)

เว็บ UX Academy ภาษาไทย และหน้าอังกฤษ 4 หน้าใน `/en/` สร้างแบบ static ด้วย Astro + TypeScript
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

## แก้ข้อมูลที่ไหน

| เรื่อง | ไฟล์ |
| --- | --- |
| การ์ดเวิร์กช็อป 3 รายการทั้งสองภาษาและภาพ Many Minds | `src/data/workshops.ts` และ `public/brand/courses/many/` |
| บทความและภาพแรกจากฟีด Medium | `src/data/articles.ts` และ `public/images/medium/` |
| ข้อความสองภาษาของ Home, Workshop, Contact, Privacy เมนู footer และแถบคุกกี้ | `src/i18n/*.ts` คำแปลในภาพบทเรียนอยู่ที่ `src/i18n/art.ts` วิธีเพิ่มหน้าอยู่ใน `ai-knowledge/i18n.md` |
| LINE อีเมล เมนู ลิงก์ Medium | `src/data/site.ts` |
| รหัส GA4 แถบขอความยินยอม และหน้าความเป็นส่วนตัว | `src/data/site.ts`, `src/components/Analytics.astro`, `src/i18n/privacy.ts` รายละเอียดอยู่ใน `ai-knowledge/analytics.md` |
| ธีมสว่าง มืด และปุ่มเลือกธีม | `src/styles/global.css`, `src/components/ThemeSwitch.astro` รายละเอียดอยู่ใน `ai-knowledge/theme.md` |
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
