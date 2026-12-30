// ข้อมูลของแต่ละเวิร์กช็อปอยู่ใน src/data/workshops.ts
const th = {
  title: 'เวิร์กช็อป UX และ AI สำหรับคนทำงาน | UX Academy',
  description: 'อบรมแบบเจอกันในห้อง 3 เวิร์กช็อปที่กำลังจะเปิด ฝึกทดสอบต้นแบบที่ AI ช่วยร่าง ตรวจเหตุผลในคำตอบของ AI และสร้าง Web App ใช้ในองค์กร',
  heading: 'อยากฝึกอะไรไปใช้กับงาน?',
  lead: 'เวิร์กช็อปของเราเป็นการอบรมแบบเจอกันในห้อง ลองเทียบโจทย์กับงานของคุณ <span class="keep">ทั้งสามเวิร์กช็อป</span>กำลังจะเปิด ยังไม่มีกำหนดวันเรียน สนใจเรื่องไหน สอบถามเราได้ทาง LINE หรืออีเมล',
  language: '',
  chooser: 'เลือกเวิร์กช็อปตามโจทย์',
  exercise: 'ตัวอย่างโจทย์ฝึก',
  artifact: 'ชิ้นงานที่ได้ลองทำ',
  send: 'ส่งข้อความประมาณนี้หาเราได้เลย',
  message: (name: string) => `สนใจเรียน ${name} อยากทราบรายละเอียดและวิธีสมัคร`,
  subject: (name: string) => `สนใจเรียน ${name}`,
};

const en: typeof th = {
  title: 'UX and AI workshops for working people | UX Academy',
  description: 'Three in-person workshops, coming soon and taught in Thai. Test prototypes drafted with AI, check the reasoning in AI answers, and build a web app for your organisation.',
  heading: 'What would you like to practise for work?',
  lead: 'Our workshops are taught in person. See which one is closest to your work. All three are coming soon, with no dates yet. Interested in one? Ask us by email or LINE.',
  language: '<strong>Taught in Thai.</strong> Need training in English for your team? <a class="keep" href="/en/contact/#team">Ask us about in-house training</a>.',
  chooser: 'Choose a workshop by task',
  exercise: 'Example exercise',
  artifact: 'What you’ll make',
  send: 'You could send us something like this',
  message: name => `I’m interested in ${name}. Could you tell me more about it and how to sign up?`,
  subject: name => `Interested in ${name}`,
};

export default { th, en };
