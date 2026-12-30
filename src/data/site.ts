export const EMAIL = 'admin@uxacademy.in.th'; // ยืนยันโดย Apirak 21 ธ.ค. 2569
export const LINE_ID = '@uxacademy';
export const LINE_URL = `https://line.me/R/ti/p/${encodeURIComponent(LINE_ID)}`;
export const MEDIUM = 'https://medium.com/ux-academy-th';

// GA4 ปิดอยู่จนกว่าจะใส่รหัส G- ขั้นตอนเปิดอยู่ใน ai-knowledge/02-analytics/README.md
export const GA_ID: string = '';
export const CONTROLLER: string = ''; // ชื่อผู้ควบคุมข้อมูลใน /privacy/ ต้องให้เจ้าของเว็บยืนยัน ห้ามเดา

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
