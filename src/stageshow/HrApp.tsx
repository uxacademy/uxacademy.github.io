// PROTOTYPE: หน้าจอแอป HR knowledge base 3 จอ วาดด้วย stageshow kit ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
import type { CSSProperties, ReactNode } from 'react'
import { BadgeCheck, Smartphone, CalendarDays, Car, ChevronLeft, ChevronRight, Clock, FileText, HeartPulse, Laptop, Receipt, Search, ThumbsDown, ThumbsUp, X } from 'lucide-react'
import { Stage, Phone, Row, Field, Button, Badge, Avatar, type Act } from './kit'
import './hr-app.css'

type Topic = { icon: ReactNode; title: string; group: string }
const I = { size: 20, strokeWidth: 1.75 }
const heart = <HeartPulse {...I} />
const starter: Topic[] = [
  { icon: <Car {...I} />, title: 'จอดรถและรถรับส่งพนักงาน', group: 'การเดินทาง' },
  { icon: <Laptop {...I} />, title: 'รับคอมและบัตรพนักงาน', group: 'เริ่มงานสัปดาห์แรก' },
  { icon: <BadgeCheck {...I} />, title: 'ผ่านทดลองงานแล้วได้อะไรเพิ่ม', group: 'เริ่มงานสัปดาห์แรก' },
]
const asked: Topic[] = [
  { icon: heart, title: 'เบิกค่ารักษาพยาบาลอย่างไร', group: 'สวัสดิการ' },
  { icon: <CalendarDays {...I} />, title: 'ลาพักร้อนได้กี่วัน', group: 'การลา' },
  { icon: <Receipt {...I} />, title: 'เบิกค่าเดินทางไปพบลูกค้า', group: 'การเงิน' },
  { icon: <Clock {...I} />, title: 'วันหยุดประจำปี 2570', group: 'การลา' },
  { icon: <FileText {...I} />, title: 'ขอหนังสือรับรองเงินเดือน', group: 'เอกสาร' },
  { icon: <Smartphone {...I} />, title: 'เบิกค่าโทรศัพท์รายเดือน', group: 'การเงิน' },
]
const found: [icon: ReactNode, before: string, after: string, snippet: string][] = [
  [heart, '', 'ค่ารักษาพยาบาลอย่างไร', 'ยื่นใบเสร็จในแอปภายใน 30 วัน เงินเข้าพร้อมเงินเดือนรอบถัดไป'],
  [<Receipt {...I} />, '', 'ค่าเดินทางไปพบลูกค้า', 'แนบใบเสร็จค่าแท็กซี่หรือระยะทางที่ขับ หัวหน้าอนุมัติก่อนสิ้นเดือน'],
  [<Laptop {...I} />, '', 'ค่าอุปกรณ์ทำงานที่บ้าน', 'เก้าอี้ จอ และคีย์บอร์ด เบิกได้ครั้งเดียวหลังผ่านทดลองงาน'],
  [<BadgeCheck {...I} />, '', 'ค่าอบรมและคอร์สเรียน', 'เลือกคอร์สที่ตรงกับงาน ส่งให้หัวหน้าอนุมัติก่อนสมัคร'],
  [<Smartphone {...I} />, '', 'ค่าโทรศัพท์รายเดือน', 'แนบใบแจ้งค่าบริการของเดือนนั้น ส่งได้ถึงวันที่ 5 ของเดือนถัดไป'],
  [<Clock {...I} />, 'ขอ', 'ค่าล่วงเวลา', 'บันทึกเวลาในระบบ แล้วให้หัวหน้ายืนยันภายในสัปดาห์นั้น'],
]
const steps = ['ถ่ายรูปใบเสร็จและใบรับรองแพทย์', 'เปิดแอป เลือก “เบิกสวัสดิการ” แล้วแนบรูป', 'รอ HR ตรวจ 3 วันทำการ', 'เงินเข้าบัญชีพร้อมเงินเดือนรอบถัดไป']

const Tile = ({ children }: { children: ReactNode }) => <span className="hrk-tile">{children}</span>
const Go = () => <ChevronRight size={18} strokeWidth={1.75} className="hrk-go" />
const List = ({ label, items }: { label: string; items: Topic[] }) => (
  <>
    <div className="hrk-label">{label}</div>
    <div className="hrk-list">
      {items.map((t) => <Row key={t.title} lead={<Tile>{t.icon}</Tile>} title={t.title} subtitle={t.group}><Go /></Row>)}
    </div>
  </>
)
const lens = <Search size={18} strokeWidth={1.75} />
const QUERY = 'เบิก'

// หน้าแรกกับผลค้นหาเป็นจอเดียวกัน: แตะช่องค้นหา หัวเรื่องพับขึ้น ช่องเดิมเลื่อนตาม ไม่สลับชิ้น
function Find({ q = '', searching = false }: { q?: string; searching?: boolean }) {
  const hit = q === QUERY
  return (
    <div className="hrk-screen" data-searching={searching || undefined} data-hit={hit || undefined}>
      <div className="hrk-fold">
        <div className="hrk-head">
          <div className="hrk-title">คู่มือพนักงาน</div>
          <Avatar name="Sky" size={36} />
        </div>
      </div>
      <div className="hrk-bar">
        <Field className="hrk-search" data-target="search" value={q} focused={searching} placeholder="ค้นหา เช่น ลาพักร้อน" leading={lens} trailing={q ? <span className="hrk-clear"><X size={12} strokeWidth={2.5} /></span> : undefined} />
        <span className="hrk-cancel" data-target="cancel">ยกเลิก</span>
      </div>
      <div className="hrk-swap">
        <div className="hrk-home">
          <List label="สำหรับพนักงานใหม่" items={starter} />
          <List label="ถามบ่อยเดือนนี้" items={asked} />
        </div>
        <div className="hrk-hits" data-show={hit || undefined}>
          <div className="hrk-label">พบ 6 เรื่อง</div>
          <div className="hrk-list">
            {found.map(([icon, before, after, snippet], i) => (
              <Row key={after} data-target={i ? undefined : 'hit'} style={{ '--i': i } as CSSProperties} lead={<Tile>{icon}</Tile>} title={<span>{before}<mark>{QUERY}</mark>{after}</span>} subtitle={<span className="hrk-snippet">{snippet}</span>}><Go /></Row>
            ))}
          </div>
          <div className="hrk-ask">
            <div><b>ยังไม่เจอคำตอบ</b><span>ทีม HR ตอบภายใน 1 วันทำการ</span></div>
            <Button variant="primary" size="large" className="hrk-btn">ถาม HR</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Answer() {
  return (
    <div className="hrk-screen hrk-screen--page">
      <div className="hrk-back" data-target="back"><ChevronLeft size={24} strokeWidth={2} />ค้นหา</div>
      <div className="hrk-title hrk-title--page">เบิกค่ารักษาพยาบาลอย่างไร</div>
      <div className="hrk-meta"><Badge tone="accent">สวัสดิการ</Badge><span>อัปเดต 2 ธ.ค. 2569</span></div>
      <p className="hrk-short">ยื่นใบเสร็จในแอปภายใน 30 วันหลังรักษา เบิกได้ปีละ 30,000 บาท ใช้ได้ตั้งแต่วันแรกที่เริ่มงาน</p>
      <div className="hrk-label hrk-label--flush">ขั้นตอน</div>
      <ol className="hrk-steps">{steps.map((s, i) => <li key={s}><span>{i + 1}</span>{s}</li>)}</ol>
      <div className="hrk-label hrk-label--flush">เอกสารที่ใช้</div>
      <div className="hrk-list hrk-list--flush">
        <Row lead={<Tile><FileText {...I} /></Tile>} title="แบบฟอร์มเบิกค่ารักษา" subtitle="PDF 1 หน้า"><Go /></Row>
        <Row lead={<Tile>{heart}</Tile>} title="รายชื่อโรงพยาบาลในเครือ" subtitle="42 แห่งทั่วประเทศ"><Go /></Row>
        <Row lead={<Tile><Receipt {...I} /></Tile>} title="ตัวอย่างใบเสร็จที่ใช้เบิกได้" subtitle="รูปภาพ 2 รูป"><Go /></Row>
      </div>
      <div className="hrk-helped">
        <span>คำตอบนี้ช่วยได้ไหม</span>
        <Button size="large" className="hrk-btn" icon={<ThumbsUp size={16} strokeWidth={1.75} />}>ช่วยได้</Button>
        <Button size="large" className="hrk-btn" icon={<ThumbsDown size={16} strokeWidth={1.75} />}>ยังไม่ชัด</Button>
      </div>
    </div>
  )
}

type S = { view: 'home' | 'results' | 'answer'; q: string }
const stills: Record<string, S> = { home: { view: 'home', q: '' }, results: { view: 'results', q: QUERY }, answer: { view: 'answer', q: QUERY } }
const REST = { x: 300, y: 600 }

// เรื่องเดียว: ค้นคำว่า "เบิก" เจอผล เปิดคำตอบ แล้วถอยกลับทางเดิมจนถึงหน้าแรก
const script = async (a: Act<S>) => {
  await a.wait(1400)
  await a.click('search')
  a.put({ view: 'results' })
  await a.wait(600)
  await a.type('q', QUERY, { interval: 150 })
  await a.wait(1600)
  await a.click('hit')
  a.put({ view: 'answer' })
  await a.wait(3400)
  await a.click('back')
  a.put({ view: 'results' })
  await a.wait(1000)
  await a.click('cancel')
  a.put({ view: 'home', q: '' })
  await a.move(REST)
  await a.wait(900)
}

/** จอนิ่ง: <HrApp screen="home" client:only="react" /> เล่นเรื่อง: เพิ่ม play (ภาพนิ่งตอนลดการเคลื่อนไหวคือจอ screen) */
export default function HrApp({ screen = 'home', width = 340, play = false }: { screen?: keyof typeof stills; width?: number; play?: boolean }) {
  const height = Math.round(width * 2.13)
  return (
    <Stage<S> unframed fidelity="realistic" tokens={{ '--ss-accent': '#0b5c8a', '--ss-accent-soft': '#e3eff5', '--ss-accent-text': '#0b5c8a' }} width={width + 40} height={height + 40} className="hrk"
      initial={play ? stills.home : stills[screen]} poster={stills[screen]} script={play ? script : undefined} cursor={play ? { at: REST, style: 'touch' } : undefined}>
      {(s) => (
        <Phone width={width} frame="silver" className="hrk-phone">
          <div className="hrk-layer" data-under={s.view === 'answer' || undefined}><Find q={s.q} searching={s.view !== 'home'} /></div>
          <div className="hrk-layer hrk-push" data-on={s.view === 'answer' || undefined}><Answer /></div>
        </Phone>
      )}
    </Stage>
  )
}
