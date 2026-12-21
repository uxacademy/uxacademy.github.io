export const EMAIL = 'admin@uxacademy.in.th'; // ยืนยันโดย Apirak 21 ธ.ค. 2569
export const LINE_ID = '@uxacademy';
export const LINE_URL = `https://line.me/R/ti/p/${encodeURIComponent(LINE_ID)}`;
export const MEDIUM = 'https://medium.com/ux-academy-th';

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/workshop/', label: 'Workshop' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];

export const mailto = (subject: string, lines: string[] = []) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
  (lines.length ? '&body=' + encodeURIComponent(lines.join('\r\n')) : '');
