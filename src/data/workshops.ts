// ข้อมูลสำหรับหน้าเปรียบเทียบเวิร์กช็อป รายละเอียดการเปิดสอนแยกไว้ในหน้าของแต่ละหลักสูตร
export interface Workshop {
  id: string; // ใช้เป็น anchor และรหัสใน analytics ห้ามเปลี่ยนหลังเผยแพร่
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

export const canBuild = '/workshop/#anyone-can-build';
