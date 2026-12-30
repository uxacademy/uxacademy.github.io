export type Lang = 'th' | 'en';

// หน้าที่มีภาษาอังกฤษแล้ว เมนู ปุ่มสลับภาษา และป้าย (in Thai) อ่านจากรายการนี้
const TRANSLATED = ['/', '/workshop/', '/contact/', '/privacy/'];

export const langOf = (locale?: string): Lang => (locale === 'en' ? 'en' : 'th');
export const hasEnglish = (href: string) => TRANSLATED.includes(href.split('#')[0]);
export const localHref = (lang: Lang, href: string) => (lang === 'en' && hasEnglish(href) ? `/en${href}` : href);
export const inThai = (lang: Lang, href: string) => (lang === 'en' && !hasEnglish(href) ? ' (in Thai)' : '');
