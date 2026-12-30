export const EMAIL = 'admin@uxacademy.in.th'; // ยืนยันโดย Apirak 21 ธ.ค. 2569
export const LINE_ID = '@uxacademy';
export const LINE_URL = `https://line.me/R/ti/p/${encodeURIComponent(LINE_ID)}`;
export const MEDIUM = 'https://medium.com/ux-academy-th';

export const GA_ID: string = 'G-0X33YLFL27'; // ปล่อยว่างเพื่อปิด GA4 วิธีปิดอยู่ใน ai-knowledge/02-analytics/README.md
// ผู้ควบคุมข้อมูลใน /privacy/ ยืนยันโดย Apirak 31 ธ.ค. 2569
export const CONTROLLER = {
  th: {
    name: 'บริษัท ยูเอ็กซ์เอ จำกัด',
    address: '8/66 หมู่ 6 ถนนศาลาธรรมสพน์ แขวงศาลาธรรมสพน์ เขตทวีวัฒนา กรุงเทพมหานคร 10170',
  },
  // ยังต้องเทียบตัวสะกดกับเอกสารจดทะเบียนก่อนเผยแพร่ (issue 4)
  en: {
    name: 'UXA Co., Ltd.',
    address: '8/66 Moo 6, Sala Thammasop Road, Sala Thammasop, Thawi Watthana, Bangkok 10170',
  },
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/workshop/', label: 'Workshop' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];

// หน้าเล่าเรื่องสำหรับแต่ละสายงาน
export const FOR = [
  { href: '/for/hrd/', label: 'HRD' },
  { href: '/for/sales-marketing/', label: 'Sales & Marketing' },
  { href: '/for/procurement/', label: 'Procurement' },
];

export const mailto = (subject: string, lines: string[] = []) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
  (lines.length ? '&body=' + encodeURIComponent(lines.join('\r\n')) : '');
