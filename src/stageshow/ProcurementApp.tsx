// แอป "ขอราคา" ทีมจัดซื้อค้นว่าใครขายของที่อยากได้ แล้วส่งอีเมลขอใบเสนอราคาให้ทุกเจ้าพร้อมกัน วาดด้วย stageshow kit ข้อมูลทั้งหมดเป็นข้อมูลสมมติ
import type { CSSProperties } from 'react'
import { ChevronLeft, FileText, Search, X } from 'lucide-react'
import { Stage, Phone, Row, Button, Avatar, Check, Field, Roll, type Act } from './kit'
// โครงจอ รายการ และการดันหน้าใช้ชุดเดียวกับแอปของ HRD ไฟล์ procurement-app.css มีเฉพาะส่วนที่ต่าง
import './hr-app.css'
import './procurement-app.css'

const QUERY = 'โน้ตบุ๊ก'
const shops: { name: string; initial: string; color: string; also: string }[] = [
  { name: 'ร้าน Sky', initial: 'S', color: '#4f93b8', also: ' จอ เมาส์' },
  { name: 'ร้านข้างออฟฟิศ', initial: 'ข', color: '#6f9b7d', also: ' พรินเตอร์' },
  { name: 'ร้านออนไลน์', initial: 'อ', color: '#7b86c7', also: ' มือถือ' },
  { name: 'ร้านปากซอย', initial: 'ป', color: '#c98f6e', also: ' งานซ่อม' },
  { name: 'ร้านห้างใหญ่', initial: 'ห', color: '#c47a9e', also: ' เครื่องใช้ไฟฟ้า' },
]
const Face = ({ s, size }: { s: (typeof shops)[number]; size: number }) => <Avatar name={s.initial} size={size} style={{ background: s.color }} />

const at = (i: number) => ({ '--i': i }) as CSSProperties

// หน้าแรกกับผลค้นหาเป็นจอเดียวกันแบบแอปของ HRD: แตะช่องค้นหา หัวเรื่องพับขึ้น ช่องเดิมเลื่อนตาม
function Find({ q, searching, picked, sent }: Omit<S, 'view'> & { searching: boolean }) {
  const hit = q === QUERY
  return (
    <div className="hrk-screen" data-searching={searching || undefined} data-hit={hit || undefined}>
      <div className="hrk-fold"><div className="hrk-head"><div className="hrk-title">ขอราคา</div></div></div>
      <div className="hrk-bar">
        <Field className="hrk-search" data-target="search" value={q} focused={searching && !hit} placeholder="อยากได้อะไร" leading={<Search size={20} strokeWidth={2} />}
          trailing={<span className="hrk-clear" data-target="clear" data-show={q !== '' || undefined}><X size={12} strokeWidth={2.5} /></span>} />
      </div>
      <div className="hrk-swap">
        <div className="hrk-home">
          <div className="hrk-label">ขอไปแล้ว</div>
          <div className="hrk-list pro-big">
            <Row title="เก้าอี้ทำงาน 12 ตัว" subtitle="ได้ใบเสนอราคา 4 จาก 5 เจ้า" />
            <Row title="พรินเตอร์ 2 เครื่อง" subtitle="ได้ครบ 3 เจ้าแล้ว" />
            <Row title="กระดาษ A4 50 รีม" subtitle="ได้ครบ 4 เจ้าแล้ว" />
          </div>
          <div className="hrk-label">ผู้ขายจาก Excel ของทีม</div>
          <div className="hrk-list pro-lines">
            <Row title="อุปกรณ์ไอที" meta="12 เจ้า" />
            <Row title="เฟอร์นิเจอร์" meta="8 เจ้า" />
            <Row title="เครื่องเขียน" meta="6 เจ้า" />
            <Row title="ของใช้ในครัว" meta="5 เจ้า" />
            <Row title="งานพิมพ์" meta="4 เจ้า" />
          </div>
        </div>
        <div className="hrk-hits" data-show={hit || undefined}>
          <div className="pro-ask" data-sent={sent || undefined}>
            <b><Roll variant="fade">{sent ? 'ส่งอีเมลครบแล้ว' : `เลือกไว้ ${shops.length} เจ้า`}</Roll></b>
            <Button variant={sent ? 'secondary' : 'primary'} size="large" className="hrk-btn" data-target="ask">{sent ? 'ดูอีเมล' : `ขอราคา ${shops.length} เจ้า`}</Button>
          </div>
          <div className="hrk-list pro-big">
            {shops.map((s, i) => (
              <Row key={s.name} style={at(i)} data-sent={sent || undefined} lead={<Face s={s} size={44} />} title={s.name}
                subtitle={<span className="pro-flip"><span><mark>{QUERY}</mark>{s.also}</span><span>รอใบเสนอราคา</span></span>}>
                <span className="pro-pick"><Check on={picked > i} size={28} /><b>ส่งแล้ว</b></span>
              </Row>
            ))}
          </div>
          <div className="pro-near">
            <div className="hrk-label">ของใกล้เคียง</div>
            <div className="hrk-list pro-lines">
              <Row title="จอคอมพิวเตอร์" meta="4 เจ้า" />
              <Row title="แท็บเล็ต" meta="3 เจ้า" />
              <Row title="กระเป๋าโน้ตบุ๊ก" meta="2 เจ้า" />
              <Row title="สายชาร์จ" meta="2 เจ้า" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Mail() {
  return (
    <div className="hrk-screen hrk-screen--page">
      <div className="hrk-back"><ChevronLeft size={24} strokeWidth={2} />{QUERY}</div>
      <div className="hrk-title hrk-title--page">อีเมลขอราคา</div>
      <div className="pro-mail">
        <div className="pro-to"><span>ถึง</span><span className="pro-faces">{shops.map((s) => <Face key={s.name} s={s} size={36} />)}</span></div>
        <div className="pro-body">
          <b>ขอใบเสนอราคา {QUERY} 20 เครื่อง</b>
          <p>เรียน <i>ชื่อร้าน</i></p>
          <p>รบกวนเสนอราคารวม VAT และค่าส่ง ต้องใช้ของวันที่ 15 ม.ค.</p>
        </div>
      </div>
      <Button variant="primary" size="large" className="hrk-btn pro-send" data-target="send">ส่งให้ทั้ง {shops.length} เจ้า</Button>
      <div className="pro-each">แยกส่งเจ้าละฉบับ ใส่ชื่อร้านให้เอง</div>
      <div className="hrk-label hrk-label--flush">แนบไปด้วย</div>
      <div className="pro-file"><FileText size={22} strokeWidth={2} />สเปกโน้ตบุ๊ก.pdf</div>
      <div className="hrk-list pro-lines pro-reply">
        <Row title="ขอคำตอบภายใน" meta="29 ธ.ค." />
        <Row title="ตอบกลับมาที่" meta="Coral ทีมจัดซื้อ" />
      </div>
    </div>
  )
}

// picked คือจำนวนแถวที่ติ๊กแล้ว นับจากบน
type S = { view: 'home' | 'found' | 'mail'; q: string; picked: number; sent: boolean }
const ALL = { q: QUERY, picked: shops.length }
const stills = {
  home: { view: 'home', q: '', picked: 0, sent: false },
  found: { view: 'found', ...ALL, sent: false },
  mail: { view: 'mail', ...ALL, sent: false },
  sent: { view: 'found', ...ALL, sent: true },
} satisfies Record<string, S>
const REST = { x: 300, y: 640 }

// เรื่องเดียว: ค้นโน้ตบุ๊ก เจอ 5 เจ้าที่ติ๊กไว้ให้ ตรวจอีเมลฉบับเดียว ส่งครบทุกเจ้า แล้วล้างช่องค้นหา ทุกอย่างจึงกลับไปที่จุดเริ่ม
const script = async (a: Act<S>) => {
  await a.wait(1200)
  a.mark('search')
  await a.click('search')
  a.put({ view: 'found' })
  await a.wait(500)
  await a.type('q', QUERY, { interval: 120 })
  a.mark('found')
  await a.wait(350)
  await a.stagger(shops, (_, i) => a.put({ picked: i + 1 }), 70)
  await a.wait(1500)
  a.mark('ask')
  await a.click('ask')
  a.put({ view: 'mail' })
  await a.wait(2300)
  a.mark('send')
  await a.click('send')
  a.put({ view: 'found' })
  await a.wait(450)
  a.mark('sent')
  a.put({ sent: true })
  await a.wait(2300)
  a.mark('clear')
  await a.click('clear')
  a.put({ view: 'home', q: '' })
  await a.move(REST)
  // ผลค้นหาจางหมดแล้ว จึงคืนค่าโดยไม่มีใครเห็น
  await a.snap(stills.home)
  await a.wait(300)
}

/** จอนิ่ง: <ProcurementApp screen="sent" client:only="react" /> เล่นเรื่อง: เพิ่ม play (ภาพนิ่งตอนลดการเคลื่อนไหวคือจอ screen) */
export default function ProcurementApp({ screen = 'sent', width = 340, play = false }: { screen?: keyof typeof stills; width?: number; play?: boolean }) {
  const height = Math.round(width * 2.104)
  return (
    <Stage<S> unframed fidelity="realistic" tokens={{ '--ss-accent': '#1d7a69', '--ss-accent-soft': '#e2f2ee', '--ss-accent-text': '#1d7a69' }} width={width + 40} height={height + 40} className="hrk pro"
      initial={play ? stills.home : stills[screen]} poster={stills[screen]} script={play ? script : undefined} cursor={play ? { at: REST, style: 'touch' } : undefined}>
      {(s) => (
        <Phone width={width} frame="silver" className="hrk-phone">
          <div className="hrk-layer" data-under={s.view === 'mail' || undefined}><Find q={s.q} searching={s.view !== 'home'} picked={s.picked} sent={s.sent} /></div>
          <div className="hrk-layer hrk-push" data-on={s.view === 'mail' || undefined}><Mail /></div>
        </Phone>
      )}
    </Stage>
  )
}
