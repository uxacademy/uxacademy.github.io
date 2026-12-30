// ข้อมูลสำหรับหน้าเปรียบเทียบเวิร์กช็อป รายละเอียดการเปิดสอนแยกไว้ในหน้าของแต่ละหลักสูตร
import type { Lang } from '../i18n';

type WorkshopId = 'building-products-with-ai' | 'thinking-with-ai' | 'anyone-can-build';
export interface Workshop {
  id: WorkshopId; // ใช้เป็น anchor และรหัสใน analytics ห้ามเปลี่ยนหลังเผยแพร่
  oldAnchor?: string; // anchor เดิมที่แชร์ไปแล้ว ผูกกับเวิร์กช็อปนี้ ไม่ใช่ลำดับ เวิร์กช็อปใหม่ไม่ต้องมี
  name: string;
  task: string;
  cover: string;
  tagline: string;
  tint: 'mint' | 'coral' | 'sky';
  outcome: string;
  audience: string;
  exercise: string;
  artifact: string;
  prepare: string;
}

// ชื่อและกลุ่มผู้เรียน มาจาก "สมมติฐานคอร์ส" ใน Brand Book ฉบับเดิม หัวข้อนี้ไม่ได้ย้ายมาใน repo
// เป้าหมายและหัวข้อของ Anyone Can Build มาจากร่างหลักสูตรของทีม ยังปรับได้
// ที่เหลือ รวมถึงการเตรียมตัวของทุกเวิร์กช็อป เป็นข้อเสนอเพื่อพิจารณา
// ทีมยืนยันว่าจะเปิดทั้งสามเวิร์กช็อป แต่ยังไม่มีรอบเรียนและยังไม่เปิดรับสมัคร
export const workshops: Workshop[] = [
  {
    id: 'building-products-with-ai',
    oldAnchor: 'course-0',
    name: 'Building Products with AI',
    task: 'ทดสอบต้นแบบที่ AI ช่วยร่าง',
    tint: 'coral',
    cover: '/brand/courses/many/course1.svg',
    tagline: 'Build with people in mind',
    outcome: 'ใช้ AI ร่างต้นแบบ แล้วทดสอบว่าคนทำสิ่งที่ตั้งใจได้จริงไหม',
    exercise: 'ลูกค้าจองบัตรแล้วกดจองซ้ำ ลองให้ AI ร่างหน้ายืนยันสองแบบ แล้วให้เพื่อนหาบัตรโดยไม่บอกว่าต้องกดตรงไหน',
    artifact: 'ต้นแบบสองแบบกับบันทึกจุดที่เพื่อนลังเล ใช้เลือกว่าจะทดสอบหน้าจอไหนต่อ',
    prepare: 'เลือกหนึ่งหน้าจอที่คนมักถามวิธีใช้ ลบข้อมูลส่วนตัวออกก่อน',
    audience: 'UX Designer · PM · PO',
  },
  {
    id: 'thinking-with-ai',
    oldAnchor: 'course-1',
    name: 'Thinking with AI',
    task: 'ตรวจเหตุผลก่อนเชื่อคำตอบ AI',
    tint: 'mint',
    cover: '/brand/courses/many/course2.svg',
    tagline: 'Think clearly together',
    outcome: 'แยกข้อเท็จจริงออกจากข้อสันนิษฐานในคำตอบของ AI ก่อนตัดสินใจ',
    exercise: 'AI เสนอให้ส่งข้อความเตือนเมื่อคนลืมนัด ลองตั้งคำถามว่าคนลืมจริงไหม มีสาเหตุอื่นอะไรได้อีก แล้วหาหลักฐานที่อาจทำให้เปลี่ยนใจ',
    artifact: 'บันทึกทางเลือกและหลักฐานหนึ่งหน้า ใช้ตัดสินใจว่าจะทำระบบเตือนนัดหรือหาสาเหตุเพิ่ม',
    prepare: 'นึกถึงเรื่องที่กำลังชั่งใจ เล่าบริบทสั้น ๆ โดยไม่เปิดเผยข้อมูลภายใน',
    audience: 'ผู้บริหารและคนทำงานความรู้',
  },
  {
    id: 'anyone-can-build',
    oldAnchor: 'course-2',
    name: 'Anyone Can Build',
    task: 'สร้าง Web App ใช้ในองค์กรด้วย AI',
    tint: 'sky',
    cover: '/brand/courses/many/course3.svg',
    tagline: 'Start with understanding',
    outcome: 'พัฒนา Web App ไว้ใช้ในองค์กรได้ โดยให้ AI ช่วยเขียนโค้ด',
    exercise: 'ช่วงเช้าสัมภาษณ์คนที่จะใช้ ทำ Persona กับ Sprint Map เพื่อหาว่างานตรงไหนน่าสร้างแอปมาช่วย ช่วงบ่ายเขียน Prototype Brief ให้ AI สร้าง ให้เพื่อนลองใช้ ต่อฐานข้อมูลกับล็อกอิน แล้วเอาขึ้น Vercel',
    artifact: 'Web App ที่ใช้งานจริง ทีมล็อกอินเข้ามาใช้ข้อมูลร่วมกันได้ พร้อม Prototype Brief ที่ใช้สั่ง AI ทำต่อ',
    prepare: 'เลือกงานในองค์กรที่อยากให้ดีขึ้นหนึ่งเรื่อง เตรียมตัวอย่างที่ใช้ข้อมูลสมมติ',
    audience: 'ผู้เชี่ยวชาญในสายงาน',
  },
];

// ข้อเท็จจริงต้องแก้พร้อมภาษาไทยด้านบน
const english: Record<WorkshopId, Pick<Workshop, 'task' | 'outcome' | 'exercise' | 'artifact' | 'prepare' | 'audience'>> = {
  'building-products-with-ai': {
    task: 'Test a prototype drafted with AI',
    outcome: 'Draft a prototype with AI, then test whether people can do what they came to do',
    exercise: 'Customers book a ticket, then book it again. Have AI draft two confirmation screens, then ask a classmate to find the ticket without telling them where to tap.',
    artifact: 'Two prototypes, with notes on where your classmate hesitated, to help you choose which screen to test next',
    prepare: 'Pick one screen people often ask how to use. Remove any personal data first.',
    audience: 'UX Designer · PM · PO',
  },
  'thinking-with-ai': {
    task: 'Check the reasoning before you trust an AI answer',
    outcome: 'Separate facts from assumptions in an AI answer before you decide',
    exercise: 'AI suggests sending reminders because people forget appointments. Do they really forget? What else could explain it? Look for evidence that might change your mind.',
    artifact: 'A one-page record of options and evidence, to help you decide whether to build the reminders or keep looking for the cause',
    prepare: 'Think of a decision you’re weighing up. Describe it briefly, without sharing internal information.',
    audience: 'Executives and knowledge workers',
  },
  'anyone-can-build': {
    task: 'Build a web app for your organisation with AI',
    outcome: 'Build a web app your organisation can use, with AI helping to write the code',
    exercise: 'In the morning, interview the people who’ll use it, then make a persona and a sprint map to find where an app could help. In the afternoon, write a prototype brief for AI to build from, let a classmate try it, connect a database and login, and put it live on Vercel.',
    artifact: 'A working web app your team can log in to and share data in, plus the prototype brief for carrying on with AI',
    prepare: 'Choose one task at work you’d like to improve. Prepare an example using made-up data.',
    audience: 'People who know their field',
  },
};

export const workshopsIn = (lang: Lang) => (lang === 'en' ? workshops.map(w => ({ ...w, ...english[w.id] })) : workshops);

export const canBuild = '/workshop/#anyone-can-build';
