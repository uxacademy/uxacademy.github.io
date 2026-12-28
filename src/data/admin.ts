// เมนู Branding ใน /admin ลำดับนี้คือลำดับในเมนู
export const BRANDING = [
  { id: 'character', name: 'Character', about: 'ตัวละคร ท่าทาง และภาพเล่าเรื่อง' },
  { id: 'templates', name: 'แม่แบบและไฟล์', about: 'โพสต์ สไลด์ เอกสาร โลโก้ สี และฟอนต์' },
  { id: 'strategy', name: 'กลยุทธ์แบรนด์', about: 'เราเป็นใคร พูดกับใคร และตัดสินใจอย่างไร' },
  { id: 'visual', name: 'งานภาพ', about: 'เลือกภาพให้ตรงเรื่อง พร้อมตัวอย่าง' },
  { id: 'voice', name: 'เสียงของเรา', about: 'น้ำเสียงและวิธีพูด' },
  { id: 'social', name: 'Social', about: 'วิธีเขียน Blog, Facebook, X, LinkedIn และ Instagram' },
  { id: 'review', name: 'ตรวจงาน', about: 'รายการตรวจก่อนปล่อยเว็บไซต์และ Social' },
].map(b => ({ ...b, href: `/admin/brand/${b.id}/` }));

// อ่านเอกสารต้นทาง .md ทีละหัวข้อ ถ้าหัวข้อหรือตารางหาย ให้ build หยุดแทนที่จะขึ้นหน้าว่าง
export const part = (md: string, heading: string) => {
  const lines = md.split('\n');
  const start = lines.findIndex(l => /^#+ /.test(l) && l.replace(/^#+ /, '').trim() === heading);
  if (start < 0) throw new Error(`ไม่พบหัวข้อ "${heading}" ในเอกสารแบรนด์`);
  const level = lines[start].indexOf(' ');
  const end = lines.findIndex((l, i) => i > start && /^#+ /.test(l) && l.indexOf(' ') <= level);
  return lines.slice(start + 1, end < 0 ? undefined : end);
};
const must = <T>(rows: T[], heading: string) => { if (!rows.length) throw new Error(`หัวข้อ "${heading}" ไม่มีรายการ`); return rows; };
export const table = (md: string, heading: string) =>
  must(part(md, heading).filter(l => l.startsWith('|')).map(l => l.split('|').slice(1, -1).map(c => c.trim())).filter((_, i) => i !== 1), heading);
export const list = (md: string, heading: string) =>
  must(part(md, heading).filter(l => /^(-|\d+\.) /.test(l)).map(l => l.replace(/^(-|\d+\.) /, '').trim()), heading);
