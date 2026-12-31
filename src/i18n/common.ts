// ข้อความที่ทุกหน้าใช้ร่วมกัน: เมนู footer ปุ่มติดต่อ และแถบคุกกี้
const th = {
  ogLocale: 'th_TH',
  skip: 'ข้ามไปที่เนื้อหา',
  home: 'UX Academy กลับหน้าแรก',
  menu: 'เมนูหลัก',
  theme: { label: 'ธีม', system: 'ตามเครื่อง', light: 'สว่าง', dark: 'มืด' },
  explore: 'ไปที่',
  fields: 'สำหรับสายงาน',
  media: 'ติดต่อและสื่อ',
  medium: 'บทความบน Medium',
  brand: 'โลโก้และแบรนด์ สำหรับสื่อและผู้สนับสนุน',
  privacy: 'ความเป็นส่วนตัว',
  cookies: 'ตั้งค่าคุกกี้',
  consent: {
    label: 'ความยินยอมเรื่องคุกกี้',
    ask: 'ขอใช้คุกกี้ Google Analytics ดูว่าคนใช้เว็บอย่างไร จะได้ปรับให้<span class="keep">ดีขึ้น</span>',
    details: 'อ่านรายละเอียด',
    decline: 'ไม่ยอมรับ',
    accept: 'ยอมรับ',
  },
  inquiry: {
    email: 'ส่งอีเมล',
    emailLabel: (title: string) => `ส่งอีเมลเรื่อง${title}`,
    line: 'เพิ่มเพื่อน LINE',
    lineLabel: (id: string, title: string) => `เพิ่มเพื่อน LINE ${id} เพื่อสอบถามเรื่อง${title} (เปิดในแท็บใหม่)`,
  },
  qr: {
    label: 'เพิ่มเพื่อนใน LINE',
    alt: 'QR Code เพิ่มเพื่อน UX Academy ใน LINE',
    scan: 'สแกนเพื่อเพิ่มเพื่อนใน LINE',
  },
};

const en: typeof th = {
  ogLocale: 'en_US',
  skip: 'Skip to content',
  home: 'UX Academy home',
  menu: 'Main menu',
  theme: { label: 'Theme', system: 'System', light: 'Light', dark: 'Dark' },
  explore: 'Explore',
  fields: 'For your field',
  media: 'Contact and media',
  medium: 'Articles on Medium (in Thai)',
  brand: 'Logos and brand for media and sponsors',
  privacy: 'Privacy',
  cookies: 'Cookie settings',
  consent: {
    label: 'Cookie consent',
    ask: 'May we use Google Analytics cookies to see how people use this site, so we can improve it?',
    details: 'Read the details',
    decline: 'Decline',
    accept: 'Accept',
  },
  inquiry: {
    email: 'Email us',
    emailLabel: title => `Email us about ${title}`,
    line: 'Add us on LINE',
    lineLabel: (id, title) => `Add ${id} on LINE to ask about ${title} (opens in a new tab)`,
  },
  qr: {
    label: 'Add us on LINE',
    alt: 'QR code to add UX Academy on LINE',
    scan: 'Scan to add us on LINE',
  },
};

export default { th, en };
