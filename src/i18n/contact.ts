const th = {
  title: 'Contact | ติดต่อ UX Academy',
  description: 'ติดต่อ UX Academy ทาง LINE และอีเมล สอบถามเวิร์กช็อปรายบุคคล จัดอบรมภายใน และปรึกษาโครงการ UX พร้อมตัวอย่างข้อความ',
  heading: 'อยากคุยเรื่องไหน<wbr/>กับเรา?',
  lead: 'เลือกเรื่องที่อยากคุย แล้วเพิ่มเพื่อนใน LINE หรือเปิดอีเมลเพื่อแก้ข้อความตัวอย่างก่อนส่ง',
  tell: 'ลองเล่าให้เราฟัง',
  sample: 'ตัวอย่างข้อความ',
  back: 'กลับไปดูเวิร์กช็อป',
  topics: {
    individual: {
      tag: '01 / บุคคล', title: 'สนใจเวิร์กช็อป', note: '', subject: 'สอบถามเวิร์กช็อป',
      prepare: ['งานที่ทำอยู่ตอนนี้', 'สิ่งที่อยากฝึกหรือโจทย์ที่กำลังเจอ', 'ประสบการณ์ที่มีในเรื่องนี้'],
      sample: 'สนใจเวิร์กช็อปสำหรับคนดูแลร้านค้าออนไลน์ อยากลองใช้ AI ร่างต้นแบบ แต่ยังไม่เคยทดสอบกับลูกค้า ควรเริ่มจากเรื่องไหนดี',
    },
    team: {
      tag: '02 / องค์กร', title: 'จัดอบรมภายใน', note: '', subject: 'สนใจจัดอบรมภายใน',
      prepare: ['โจทย์ของทีมหรือสิ่งที่อยากให้ทีมทำได้', 'จำนวนคนและบทบาทของผู้เรียน', 'ตัวอย่างงานที่อยากนำมาฝึก'],
      sample: 'สนใจจัดอบรมภายในให้ทีมออกแบบและทีมบริการลูกค้า 8 คน อยากฝึกสัมภาษณ์ลูกค้าเพื่อนำมาปรับระบบจอง เริ่มต้นอย่างไรดี',
    },
    project: {
      tag: '03 / โครงการ', title: 'หาที่ปรึกษา', note: '', subject: 'ปรึกษาโครงการ UX',
      prepare: ['ผลิตภัณฑ์หรือบริการที่ทำอยู่', 'จุดที่ผู้ใช้ติดหรือสิ่งที่สังเกตเห็น', 'เรื่องที่ทีมกำลังต้องตัดสินใจ'],
      sample: 'เรามีแอปนัดคิวคลินิก ลูกค้าหลายคนนัดแล้วยังโทรมายืนยันอีกรอบ ทีมกำลังตัดสินใจว่าจะแก้หน้าไหนก่อน อยากปรึกษาว่าควรเริ่มเก็บข้อมูลอย่างไรครับ',
    },
  },
};

const en: typeof th = {
  title: 'Contact UX Academy',
  description: 'Contact UX Academy by email or LINE about workshops, in-house training and UX consulting, with sample messages to get you started.',
  heading: 'What would you like to talk about?',
  lead: 'Pick a topic, then open an email and edit the sample message before you send it, or add us on LINE. You can write to us in English.',
  tell: 'Tell us about',
  sample: 'Sample message',
  back: 'Back to workshops',
  topics: {
    individual: {
      tag: '01 / FOR YOU', title: 'Workshops', note: 'Our workshops are taught in Thai.', subject: 'Workshop enquiry',
      prepare: ['The work you do now', 'What you’d like to practise, or a problem you’re facing', 'Your experience with it so far'],
      sample: 'I run an online shop and I’m interested in a workshop. I’d like to draft prototypes with AI, but I’ve never tested anything with customers. Where should I start?',
    },
    team: {
      tag: '02 / FOR YOUR TEAM', title: 'In-house training', note: 'Need it in English? Ask us first.', subject: 'In-house training enquiry',
      prepare: ['Your team’s challenge, or what you’d like them to be able to do', 'How many people, their roles, and the language you’d like the training in', 'An example of work you’d like to practise on'],
      sample: 'We’re looking for in-house training for 8 people from our design and customer service teams. We’d like to practise interviewing customers so we can improve our booking system. Could it be run in English, and how do we start?',
    },
    project: {
      tag: '03 / FOR YOUR PROJECT', title: 'UX consulting', note: '', subject: 'UX project enquiry',
      prepare: ['The product or service you’re working on', 'Where users get stuck, or what you’ve noticed', 'The decision your team is facing'],
      sample: 'We have a clinic booking app. Many customers book, then still phone us to confirm. We’re deciding which screen to fix first. Could you advise us on how to start gathering evidence?',
    },
  },
};

export default { th, en };
