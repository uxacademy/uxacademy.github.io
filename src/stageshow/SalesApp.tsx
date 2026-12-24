// แอป "วันนี้คุยกับใคร" ติดตามและนัดหมายลูกค้า วาดด้วย stageshow kit ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
import type { ReactNode } from 'react'
import { CalendarClock, Check as Tick, ChevronLeft, Mail, MessageCircle, MessagesSquare, Search, X } from 'lucide-react'
import { Stage, Phone, Row, Button, Avatar, Check, Collapse, Field, Roll, type Act } from './kit'
// โครงจอ รายการ และการดันหน้าใช้ชุดเดียวกับแอปของ HRD ไฟล์ sales-app.css มีเฉพาะส่วนที่ต่าง
import './hr-app.css'
import './sales-app.css'

const I = { size: 14, strokeWidth: 2 }
const today: { name: string; todo: string; from: ReactNode }[] = [
  { name: 'Sky', todo: 'รอใบเสนอราคา', from: null },
  { name: 'Honey', todo: 'นัดดูตัวอย่าง', from: <><MessagesSquare {...I} />เพจ เมื่อวันอังคาร</> },
  { name: 'Mint', todo: 'ขอคุยต่อ', from: <><Mail {...I} />อีเมล เมื่อวันจันทร์</> },
]
const DAYS = ['ศ. 25', 'จ. 28', 'อ. 29', 'พ. 30']
const PICK = 'อ. 29'
const talks = [
  ['พ. 23 ธ.ค.', 'ขอใบเสนอราคาภายในวันศุกร์'],
  ['อ. 22 ธ.ค.', 'อยากเริ่มใช้เดือนมกราคม'],
  ['จ. 21 ธ.ค.', 'ทักมาถามแบบทีม 8 คน'],
]
const QUERY = 'ทีม'
const found: [name: string, before: string, after: string, day: string][] = [
  ['Sky', 'ทักมาถามแบบ', ' 8 คน', 'จ. 21'],
  ['Honey', 'อยากให้หัวหน้า', 'ดูตัวอย่างด้วย', 'อ. 22'],
  ['Mint', 'ถามราคาสำหรับ', 'บัญชี', 'จ. 21'],
]

const Meet = ({ name, what, day }: { name: string; what: string; day: string }) => <Row lead={<Avatar name={name} size={36} />} title={name} subtitle={what} meta={day} />

function Today({ done }: { done: boolean }) {
  return (
    <div className="hrk-screen">
      <div className="sal-top">
        <div><div className="sal-date">พฤหัสบดี 24 ธันวาคม</div><div className="hrk-title">วันนี้คุยกับใคร</div></div>
        <span className="sal-search"><Search size={22} strokeWidth={2} /></span>
      </div>
      <div className="sal-left">
        <Roll variant="fade">{done ? 'เหลืออีก 2 คน' : 'ต้องติดต่อ 3 คน'}</Roll>
        <span className="sal-bar">{today.map((c, i) => <i key={c.name} data-on={(done && i === 0) || undefined} />)}</span>
      </div>
      <div className="hrk-list sal-today">
        {today.map((c, i) => {
          const on = done && i === 0
          return (
            <Row key={c.name} data-target={i ? undefined : 'sky'} data-done={on || undefined} lead={<Avatar name={c.name} size={48} />}
              title={c.name} subtitle={<><b><Roll variant="fade">{on ? `นัดแล้ว ${PICK} ธ.ค.` : c.todo}</Roll></b><span className="sal-from">{c.from ?? <><MessageCircle {...I} /><span className="sal-flip"><span>LINE เมื่อวาน</span><span>LINE วันนี้</span></span></>}</span></>}>
              <Check on={on} size={28} data-target={i ? undefined : 'tick'} />
            </Row>
          )
        })}
      </div>
      <div className="hrk-label">นัดหมาย</div>
      <div className="hrk-list">
        <Meet name="Honey" what="ถามผลหลังดูตัวอย่าง" day="ศ. 25" />
        <Meet name="Mint" what="ส่งรายละเอียดเพิ่ม" day="จ. 28" />
        <Collapse open={done} className="sal-slot"><Meet name="Sky" what="คุยเรื่องใบเสนอราคา" day={PICK} /></Collapse>
        <Meet name="Honey" what="ทบทวนข้อเสนอด้วยกัน" day="พ. 30" />
      </div>
    </div>
  )
}

function Find() {
  return (
    <div className="hrk-screen">
      <div className="sal-find">
        <Field className="hrk-search" value={QUERY} focused leading={<Search size={18} strokeWidth={1.75} />} trailing={<span className="hrk-clear"><X size={12} strokeWidth={2.5} /></span>} />
        <span>ยกเลิก</span>
      </div>
      <div className="hrk-label">พบลูกค้า 3 คน</div>
      <div className="hrk-list">
        {found.map(([name, before, after, day]) => <Row key={name} lead={<Avatar name={name} size={48} />} title={name} subtitle={<span>{before}<mark>{QUERY}</mark>{after}</span>} meta={day} />)}
      </div>
    </div>
  )
}

// step: 0 ยังไม่ติดต่อ, 1 ติดต่อแล้วกำลังเลือกวัน, 2 เลือกวันแล้ว, 3 บันทึกนัดแล้ว
function Customer({ step }: { step: number }) {
  const met = step > 0
  return (
    <div className="hrk-screen hrk-screen--page">
      <div className="hrk-back"><ChevronLeft size={24} strokeWidth={2} />วันนี้</div>
      <div className="sal-who">
        <Avatar name="Sky" size={64} />
        <div><div className="hrk-title hrk-title--page">Sky</div><span className="sal-from"><MessageCircle {...I} />ทักมาทาง LINE</span></div>
      </div>
      <div className="sal-next" data-met={met || undefined}>
        <div className="sal-state"><span className="sal-mark"><CalendarClock size={18} strokeWidth={2} /><Tick size={18} strokeWidth={2} /></span><Roll variant="fade">{met ? 'ติดต่อแล้ว' : 'ต้องทำวันนี้'}</Roll></div>
        <b>ส่งใบเสนอราคา แบบทีม 8 คน</b>
        <Collapse open={met}>
          <div className="sal-when">นัดคุยครั้งถัดไป</div>
          <div className="sal-days">{DAYS.map((d) => <span key={d} data-target={d === PICK ? 'day' : undefined} data-on={(d === PICK && step > 1) || undefined}>{d}</span>)}</div>
        </Collapse>
        <Button variant="primary" size="large" className="hrk-btn sal-act" data-target="act">{met ? 'บันทึกนัด' : 'ติดต่อแล้ว'}</Button>
      </div>
      <div className="hrk-label hrk-label--flush">คุยอะไรไว้</div>
      <ol className="sal-talks">{talks.map(([day, what]) => <li key={day}><span>{day}</span>{what}</li>)}</ol>
      <div className="hrk-label hrk-label--flush">ที่ Sky สนใจ</div>
      <div className="hrk-list hrk-list--flush">
        <Row title="แบบทีม" meta="8 คน" />
        <Row title="อยากเริ่ม" meta="มกราคม 2570" />
        <Row title="ตัดสินใจร่วมกับ" meta="หัวหน้าทีม" />
        <Row title="สะดวกคุย" meta="ช่วงบ่าย" />
      </div>
    </div>
  )
}

type S = { view: 'today' | 'search' | 'customer'; step: number }
const stills = {
  today: { view: 'today', step: 0 },
  search: { view: 'search', step: 0 },
  customer: { view: 'customer', step: 0 },
  plan: { view: 'customer', step: 2 },
  done: { view: 'today', step: 3 },
} satisfies Record<string, S>
const REST = { x: 300, y: 640 }

// เรื่องเดียว: เปิด Sky ติดต่อแล้ว นัดครั้งถัดไป กลับมาเห็นว่าเหลือ 2 คน แล้วแตะติ๊กออก ทุกอย่างจึงกลับไปที่จุดเริ่ม
const script = async (a: Act<S>) => {
  await a.wait(1300)
  a.mark('open')
  await a.click('sky')
  a.put({ view: 'customer' })
  await a.wait(1900)
  a.mark('contacted')
  await a.click('act')
  a.put({ step: 1 })
  await a.wait(1000)
  a.mark('pick')
  await a.click('day')
  a.put({ step: 2 })
  await a.wait(600)
  a.mark('save')
  await a.click('act')
  a.put({ view: 'today' })
  await a.wait(450)
  a.mark('done')
  a.put({ step: 3 })
  await a.wait(2000)
  a.mark('undo')
  await a.click('tick')
  a.put({ step: 0 })
  await a.wait(700)
  await a.move(REST)
}

/** จอนิ่ง: <SalesApp screen="today" client:only="react" /> เล่นเรื่อง: เพิ่ม play (ภาพนิ่งตอนลดการเคลื่อนไหวคือจอ screen) */
export default function SalesApp({ screen = 'today', width = 340, play = false }: { screen?: keyof typeof stills; width?: number; play?: boolean }) {
  const height = Math.round(width * 2.104)
  return (
    <Stage<S> unframed fidelity="realistic" tokens={{ '--ss-accent': '#0b5c8a', '--ss-accent-soft': '#e3eff5', '--ss-accent-text': '#0b5c8a' }} width={width + 40} height={height + 40} className="hrk sal"
      initial={play ? stills.today : stills[screen]} poster={stills[screen]} script={play ? script : undefined} cursor={play ? { at: REST, style: 'touch' } : undefined}>
      {(s) => (
        <Phone width={width} frame="silver" className="hrk-phone">
          <div className="hrk-layer" data-under={s.view === 'customer' || undefined}>{s.view === 'search' ? <Find /> : <Today done={s.step === 3} />}</div>
          <div className="hrk-layer hrk-push" data-on={s.view === 'customer' || undefined}><Customer step={s.step} /></div>
        </Phone>
      )}
    </Stage>
  )
}
