// บทความที่คัดไว้ เปิดอ่านฉบับเต็มที่ Medium ของ UX Academy
// เพิ่มเรื่องใหม่: ใส่ object ใหม่ใน articles ตัวแรกที่ featured: true จะขึ้นนำ
export interface Article { image: string; alt: string; title: string; topic: string; teaser: string; url: string; featured?: boolean; }

const M = 'https://medium.com/ux-academy-th/';
export const articles: Article[] = [
  {
    featured: true,
    image: '/images/medium/journey.jpeg',
    alt: 'แผนที่เส้นทางผู้ใช้ที่ทีมช่วยกันเรียงด้วยกระดาษโน้ตสีต่าง ๆ',
    title: 'User Journey คืออะไร ใช้ตอนไหนบ้าง?',
    topic: 'เข้าใจผู้ใช้',
    teaser: 'ลองไล่ดูว่าก่อนและหลังผู้ใช้กดปุ่มหนึ่งครั้ง มีอะไรเกิดขึ้นบ้าง',
    url: M + 'user-journey-%E0%B8%84%E0%B8%B7%E0%B8%AD%E0%B8%AD%E0%B8%B0%E0%B9%84%E0%B8%A3-%E0%B9%83%E0%B8%8A%E0%B9%89%E0%B8%95%E0%B8%AD%E0%B8%99%E0%B9%84%E0%B8%AB%E0%B8%99%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%87-1ef75ba74aaf',
  },
  {
    image: '/images/medium/persona.png',
    alt: 'วิธีแบ่งกลุ่มผู้ใช้ตามข้อมูลพื้นฐาน ทัศนคติ พฤติกรรม และความต้องการ',
    title: 'แยกผู้ใช้ตามนิสัยก่อน แล้วค่อยทำ Persona',
    topic: 'เข้าใจผู้ใช้',
    teaser: 'พฤติกรรมแบบไหนช่วยให้เราเห็นความต่างของผู้ใช้?',
    url: M + '%E0%B9%81%E0%B8%A2%E0%B8%81%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B9%83%E0%B8%8A%E0%B9%89%E0%B8%95%E0%B8%B2%E0%B8%A1%E0%B8%99%E0%B8%B4%E0%B8%AA%E0%B8%B1%E0%B8%A2%E0%B8%81%E0%B9%88%E0%B8%AD%E0%B8%99-%E0%B9%81%E0%B8%A5%E0%B9%89%E0%B8%A7%E0%B8%84%E0%B9%88%E0%B8%AD%E0%B8%A2%E0%B8%97%E0%B8%B3-persona-f2a50e033033',
  },
  {
    image: '/images/medium/terms.png',
    alt: 'ภาพเปรียบเทียบหน้าข้อตกลงแบบขั้นตอนเดียวและสองขั้นตอน',
    title: 'ออกแบบหน้า Term & Condition แบบไหนที่เรียกว่าจริงใจ',
    topic: 'ออกแบบหน้าจอ',
    teaser: 'ทำอย่างไรให้คนรู้ว่ากำลังตกลงอะไร?',
    url: M + '%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B8%AB%E0%B8%99%E0%B9%89%E0%B8%B2-term-condition-%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B9%84%E0%B8%AB%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%81%E0%B8%A7%E0%B9%88%E0%B8%B2%E0%B8%88%E0%B8%A3%E0%B8%B4%E0%B8%87%E0%B9%83%E0%B8%88-58bd925f342c',
  },
  {
    image: '/images/medium/chat.png',
    alt: 'ภาพร่างห้องสนทนาและแผนผังทางเลือกของบทสนทนา',
    title: 'Conversation Design ศาสตร์ที่ UX ในยุค AI ต้องรู้',
    topic: 'UX กับ AI',
    teaser: 'เมื่อผู้ใช้คุยกับระบบ เราต้องออกแบบอะไรบ้าง?',
    url: M + 'conversation-desing-%E0%B8%A8%E0%B8%B2%E0%B8%AA%E0%B8%95%E0%B8%A3%E0%B9%8C%E0%B8%97%E0%B8%B5%E0%B9%88-ux-%E0%B9%83%E0%B8%99%E0%B8%A2%E0%B8%B8%E0%B8%84-ai-%E0%B8%95%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%A3%E0%B8%B9%E0%B9%89-306286629b03',
  },
];
