// ตรวจหลัง build: URL ที่ต้องคงไว้มีครบ และลิงก์ภายในทุกหน้าไม่เสีย (รัน: npm test)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const must = [
  '/', '/workshop/', '/blog/', '/contact/', '/brand/', '/for/hrd/', '/for/sales-marketing/', '/for/procurement/', '/blog/page2/', '/feed.xml', '/sitemap-index.xml', '/CNAME',
  '/case-study/ui/2015/08/03/outlook-new-look/', '/event/2015/05/04/ux-talk-first-skeaker-arnon-homepirom/',
  '/study/2014/10/22/case-study-olx-and-kaidee/', '/study/2015/04/01/question-as-ux/',
  '/study/2015/11/02/why-everyone-should-learn-ux-2/', '/study/prototype/2015/10/03/three-pillars-of-agile-discovery/',
  '/presentation/2015/03/15/good-presentation-not-best-for-everyone/',
];
const file = u => join('dist', decodeURIComponent(u), u.endsWith('/') ? 'index.html' : '');
for (const u of must) assert(existsSync(file(u)), `ขาด ${u}`);

const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p; });
const pages = walk('dist').filter(p => p.endsWith('.html'));
// หน้าภายในและแม่แบบแบรนด์เปิดดูได้ แต่ต้องไม่ขึ้นผลค้นหา
for (const p of pages.filter(p => /^dist\/(admin|brand\/(templates|examples))\//.test(p))) {
  assert(readFileSync(p, 'utf8').includes('<meta name="robots" content="noindex">'), `${p}: ขาด noindex`);
}
// ทุกหน้าใน admin ต้องซ่อนเนื้อหาไว้หลังด่านรหัส
const admin = pages.filter(p => p.startsWith('dist/admin/'));
for (const id of ['ads', 'ui', 'brand', ...['character', 'templates', 'strategy', 'visual', 'voice', 'social', 'review'].map(b => `brand/${b}`)]) assert(admin.includes(`dist/admin/${id}/index.html`), `ขาด /admin/${id}/`);
for (const p of admin) assert(/<form id="gate"/.test(readFileSync(p, 'utf8')) && /<div id="admin"[^>]* hidden/.test(readFileSync(p, 'utf8')), `${p}: ไม่มีด่านรหัส`);
let bad = 0;
for (const p of pages) {
  for (const [, u] of readFileSync(p, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!existsSync(file(u)) && !existsSync(join('dist', decodeURIComponent(u)))) { console.error(`${p}: ลิงก์เสีย ${u}`); bad++; }
  }
}
assert.equal(readFileSync('dist/index.html', 'utf8').includes('id="course"'), true, 'ขาด /#course');
// anchor ที่แชร์ไปแล้วต้องชี้เวิร์กช็อปเดิมเสมอ แม้สลับลำดับใน workshops.ts
const cards = readFileSync('dist/workshop/index.html', 'utf8').split('<li id="').slice(1);
for (const [id, old, name] of [
  ['building-products-with-ai', 'course-0', 'Building Products with AI'],
  ['thinking-with-ai', 'course-1', 'Thinking with AI'],
  ['anyone-can-build', 'course-2', 'Anyone Can Build'],
]) {
  const card = cards.find(c => c.startsWith(`${id}"`));
  assert(card?.includes(`id="${old}"`) && new RegExp(`<h2[^>]*>${name}</h2>`).test(card), `#${id} และ #${old} ต้องชี้ไปที่ ${name}`);
}
for (const p of pages) for (const [, id] of readFileSync(p, 'utf8').matchAll(/href="\/workshop\/#([^"]+)"/g)) {
  assert(cards.some(c => c.startsWith(`${id}"`)), `${p}: ไม่มีเวิร์กช็อป #${id}`);
}
assert.equal(readFileSync('dist/workshop/index.html', 'utf8').includes('[รอข้อมูล]'), false, 'build เผยแพร่ต้องไม่มีช่องรอข้อมูล');
for (const p of walk('dist').filter(p => /\.(css|html)$/.test(p))) assert(!/animation:[^;}]*(scroll|view)\(/.test(readFileSync(p, 'utf8')), `${p}: ตัวย่อ CSS รวม animation-timeline เข้า shorthand เบราว์เซอร์จะทิ้งทั้งบรรทัด`);
console.log(`ตรวจ ${pages.length} หน้า ลิงก์ภายในเสีย ${bad} จุด`);
process.exit(bad ? 1 : 0);
