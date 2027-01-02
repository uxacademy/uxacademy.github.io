// ตรวจหลัง build: URL ที่ต้องคงไว้มีครบ และลิงก์ภายในทุกหน้าไม่เสีย (รัน: npm test)
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { lint } from '@google/design.md/linter';
import { GA_ID } from '../src/data/site.ts';

const must = [
  '/', '/workshop/', '/blog/', '/contact/', '/privacy/', '/brand/', '/for/hrd/', '/for/sales-marketing/', '/for/procurement/', '/en/', '/en/workshop/', '/en/contact/', '/en/privacy/', '/blog/page2/', '/feed.xml', '/sitemap-index.xml', '/CNAME', '/admin/anyone-can-code/',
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
const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
for (const p of pages.filter(p => /<meta name="robots" content="noindex"/.test(readFileSync(p, 'utf8')))) {
  assert(!sitemap.includes(`<loc>https://uxacademy.in.th${p.slice(4).replace(/index\.html$/, '')}</loc>`), `${p}: ตั้ง noindex แต่ยังอยู่ใน sitemap`);
}
// ทุกหน้าใน admin ต้องซ่อนเนื้อหาไว้หลังด่านรหัส
const admin = pages.filter(p => p.startsWith('dist/admin/'));
for (const id of ['ads', 'ui', 'design', 'brand', ...['character', 'templates', 'strategy', 'visual', 'voice', 'social', 'review'].map(b => `brand/${b}`)]) assert(admin.includes(`dist/admin/${id}/index.html`), `ขาด /admin/${id}/`);
for (const p of admin) assert(/<form id="gate"/.test(readFileSync(p, 'utf8')) && /<div id="admin"[^>]* hidden/.test(readFileSync(p, 'utf8')), `${p}: ไม่มีด่านรหัส`);
// ทุกหน้าที่ให้ค้นเจอต้องมีข้อมูลสำหรับผลค้นหาและการแชร์ครบ
for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const head = readFileSync(file(new URL(url).pathname), 'utf8').split('</head>')[0];
  const one = re => { const all = [...head.matchAll(re)]; assert(all.length === 1 && all[0][1].trim(), `${url}: ต้องมี ${re.source} หนึ่งค่า พบ ${all.length}`); return all[0][1]; };
  one(/<title>([^<]*)<\/title>/g);
  one(/<meta name="description" content="([^"]*)"/g);
  assert.equal(one(/<link rel="canonical" href="([^"]*)"/g), url, `${url}: canonical ไม่ตรงกับ URL ของหน้า`);
  const image = one(/<meta property="og:image" content="([^"]*)"/g);
  assert(image.startsWith('https://uxacademy.in.th/') && existsSync(file(new URL(image).pathname)), `${url}: ไม่มีไฟล์ภาพแชร์ ${image}`);
}
// structured data ใส่เฉพาะข้อมูลที่ยืนยันแล้ว เพิ่ม Event เมื่อมีรอบเรียน และ Course เมื่อมีหน้าของแต่ละเวิร์กช็อป
for (const home of ['dist/index.html', 'dist/en/index.html']) {
  const ld = JSON.parse(readFileSync(home, 'utf8').match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? 'null');
  assert.deepEqual(ld?.['@graph'].map(x => x['@type']), ['Organization', 'WebSite'], `${home}: structured data ต้องมีเฉพาะ Organization และ WebSite`);
}
// จุดกดไป Workshop บนหน้าแรก ชื่อต้องคงเดิม ไม่งั้นรายงาน GA4 จะขาดช่วง (ai-knowledge/analytics.md)
const placements = p => [...readFileSync(p, 'utf8').matchAll(/<a\b[^>]*data-placement="[^>]*>/g)].map(([a]) => ['data-placement', 'href', 'data-workshop-id'].map(k => a.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1] ?? '').join(' ').trim());
const homePlacements = [
  'nav /workshop/', 'hero /workshop/', 'process /workshop/', 'universe /workshop/', 'anyone /workshop/#anyone-can-build anyone-can-build',
  'list /workshop/#building-products-with-ai building-products-with-ai', 'list /workshop/#thinking-with-ai thinking-with-ai', 'list /workshop/#anyone-can-build anyone-can-build',
  'compare /workshop/', 'footer /workshop/',
];
assert.deepEqual(placements('dist/index.html'), homePlacements, 'Home: จุดกดไป Workshop ไม่ตรงกับ ai-knowledge/analytics.md');
assert.deepEqual(placements('dist/en/index.html'), homePlacements.map(x => x.replace(' /workshop/', ' /en/workshop/')), 'Home อังกฤษ: จุดกดไป Workshop ต้องเหมือนหน้าไทย');
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  if (!['dist/index.html', 'dist/en/index.html'].includes(p)) assert.deepEqual(placements(p), [], `${p}: data-placement ใช้เฉพาะหน้าแรก`);
  assert(!/(?:src|href)="[^"]*(?:googletagmanager|google-analytics)/.test(html), `${p}: ห้ามโหลด GA จาก HTML ต้องรอความยินยอมก่อน`);
  // ทุกหน้าที่มี footer กลางต้องขอความยินยอมได้เมื่อเปิดใช้ GA ส่วน admin ต้องไม่มีเลย
  assert.equal(html.includes('id="consent"'), Boolean(GA_ID) && html.includes('class="site-foot'), `${p}: แถบขอความยินยอมไม่ตรงกับที่ตั้งไว้`);
}
assert.equal(existsSync(file('/privacy/')), Boolean(GA_ID), 'GA_ID กับหน้า /privacy/ ต้องเปิดพร้อมกัน');
let bad = 0;
for (const p of pages) {
  for (const [, u] of readFileSync(p, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!existsSync(file(u)) && !existsSync(join('dist', decodeURIComponent(u)))) { console.error(`${p}: ลิงก์เสีย ${u}`); bad++; }
  }
}
// หน้าสองภาษา (issue 4)
const bilingual = ['/', '/workshop/', '/contact/', '/privacy/'];
const ids = html => [...html.replace(/<svg[\s\S]*?<\/svg>/g, '').matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
for (const u of bilingual) {
  const th = readFileSync(file(u), 'utf8'), en = readFileSync(file(`/en${u}`), 'utf8');
  assert(th.includes('<html lang="th">') && en.includes('<html lang="en">') && en.includes('content="en_US"'), `/en${u}: lang หรือ og:locale ไม่ถูกต้อง`);
  // แถบถามภาษาและลิงก์ใน footer เป็นส่วนเดียวที่ใช้สองภาษาพร้อมกัน
  for (const [lang, html] of [['th', th], ['en', en]]) {
    const links = [...html.matchAll(/<a\b[^>]*data-language="[^>]*>/g)].map(([a]) => ['hreflang', 'data-language', 'href'].map(k => a.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1]).join(' '));
    assert.deepEqual(links.sort(), [`en en /en${u}`, `en en /en${u}`, `th th ${u}`, `th th ${u}`], `${u} (${lang}): ลิงก์ภาษาในแถบและ footer ไม่ชี้หน้าคู่กัน`);
  }
  const enOnly = en.replace(/<section class="ask-lang dark"[\s\S]*?<\/section>|<div class="langs"[\s\S]*?<\/div>/g, '');
  const left = enOnly.replace(/href="mailto:[^"]*"/g, decodeURIComponent).match(/.{0,30}[ก-๙]+/g);
  assert.equal(left, null, `/en${u}: ยังมีข้อความไทย ${left}`);
  assert.deepEqual(ids(en), ids(th), `${u}: id ต้องตรงกัน ไม่งั้นสลับภาษาแล้ว # หลุด`);
  for (const [, href, text] of enOnly.matchAll(/<a\b[^>]*?href="(\/(?!en\/)[^"]*|https:\/\/medium[^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) assert(/Thai/.test(text), `/en${u}: ลิงก์ ${href} ต้องบอกว่าเป็นหน้าไทย`);
  for (const x of [u, `/en${u}`]) {
    const entry = sitemap.split('<url>').find(e => e.includes(`<loc>https://uxacademy.in.th${x}</loc>`)) ?? '';
    for (const [lang, href] of [['th', u], ['en', `/en${u}`]]) assert(entry.includes(`hreflang="${lang}" href="https://uxacademy.in.th${href}"`), `sitemap: ${x} ไม่มี hreflang ${lang}`);
  }
}
assert.equal(sitemap.match(/hreflang=/g).length, bilingual.length * 4, 'sitemap: hreflang ใส่เฉพาะหน้าที่มีสองภาษา');
for (const p of pages.filter(p => !bilingual.some(u => [file(u), file(`/en${u}`)].includes(p)))) assert(!readFileSync(p, 'utf8').includes('data-language='), `${p}: ไม่มีคำแปล ต้องไม่ถามหรือให้สลับภาษา`);
// รันสคริปต์เลือกภาษาจากหน้าที่ build แล้วกับผู้เข้าชมแต่ละแบบ
const visit = (u, { languages = ['en-US'], timeZone = 'Europe/London', saved = null, referrer = '' } = {}) => {
  const code = readFileSync(file(u), 'utf8').match(/<script data-lang-choice[^>]*>([\s\S]*?)<\/script>/)?.[1];
  assert(code, `${u}: ไม่มีสคริปต์เลือกภาษา`);
  const root = { dataset: {}, hidden: false };
  let to = null;
  runInNewContext(code, {
    navigator: { languages }, addEventListener() {}, localStorage: { getItem: () => saved },
    Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone }) }) },
    document: { documentElement: root, referrer },
    location: { origin: 'https://uxacademy.in.th', search: '?a=1', hash: '#team', replace: x => { to = x; } },
  });
  assert.equal(root.hidden, to !== null, `${u}: ต้องซ่อนหน้าเมื่อกำลังพาไปอีกภาษาเท่านั้น`);
  return to ?? root.dataset.askLang ?? 'อ่านต่อ';
};
const thai = { languages: ['en-US', 'th-TH'] }, inThailand = { timeZone: 'Asia/Bangkok' };
for (const [u, who, expected] of [
  ['/contact/', thai, 'อ่านต่อ'], ['/en/contact/', thai, 'th'],
  ['/contact/', inThailand, 'th'], ['/en/contact/', inThailand, 'th'],
  ['/contact/', {}, 'en'], ['/en/contact/', {}, 'อ่านต่อ'],
  ['/contact/', { saved: 'en' }, '/en/contact/?a=1#team'], ['/en/contact/', { saved: 'th' }, '/contact/?a=1#team'],
  ['/contact/', { saved: 'th' }, 'อ่านต่อ'], ['/en/contact/', { ...thai, saved: 'en' }, 'อ่านต่อ'],
  ['/contact/', { saved: 'dismissed' }, 'อ่านต่อ'], ['/en/contact/', { ...thai, saved: 'dismissed' }, 'อ่านต่อ'],
  // กดลิงก์ไปอีกภาษาจากหน้าคู่กัน เช่น "Thai version" ใน /en/privacy/ ต้องไม่ถูกพากลับ
  ['/contact/', { saved: 'en', referrer: 'https://uxacademy.in.th/en/contact/' }, 'อ่านต่อ'],
  ['/contact/', { saved: 'en', referrer: 'https://uxacademy.in.th/blog/' }, '/en/contact/?a=1#team'],
]) assert.equal(visit(u, who), expected, `${u} ${JSON.stringify(who)}: เลือกภาษาไม่ตรงกับ issue 4`);
// ธีม (issue 6): หน้าสาธารณะเลือกธีมได้และตามเครื่องเมื่อยังไม่เลือก หน้าภายในกับแม่แบบแบรนด์คงสว่าง
const themeScript = p => readFileSync(p, 'utf8').split('</head>')[0].match(/<script data-theme-init[^>]*>([\s\S]*?)<\/script>/)?.[1];
for (const p of pages) {
  const html = readFileSync(p, 'utf8'), isPublic = html.includes('class="site-head"');
  assert.equal(Boolean(themeScript(p)) && html.includes('class="theme"'), isPublic, `${p}: ตัวเลือกธีมกับสคริปต์ใน head ต้องมีเฉพาะหน้าสาธารณะ`);
  if (p.startsWith('dist/admin/')) assert(/<html[^>]* data-color-mode="light"/.test(html), `${p}: หน้า admin ต้องคงสว่าง`);
}
for (const [saved, expected] of [[null, undefined], ['light', 'light'], ['dark', 'dark'], ['อื่น ๆ', undefined], [new Error('ปิด storage'), undefined]]) {
  const dataset = {};
  runInNewContext(themeScript('dist/index.html'), {
    document: { documentElement: { dataset } },
    localStorage: { getItem: k => { if (saved instanceof Error) throw saved; return k === 'theme' ? saved : null; } },
  });
  assert.equal(dataset.colorMode, expected, `ธีมที่บันทึกไว้ ${saved}: ตั้งค่าตอนโหลดไม่ถูก`);
}
for (const w of ['Coming soon', 'No dates yet', 'Taught in Thai']) for (const p of ['dist/en/index.html', 'dist/en/workshop/index.html']) assert(new RegExp(w, 'i').test(readFileSync(p, 'utf8')), `${p}: ต้องบอกว่า ${w}`);
// type ตรวจ key ที่ขาดแล้ว แต่ไม่เห็นรายการที่สั้นกว่า จึงเทียบรูปร่างของข้อความด้วย
const shape = v => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v);
for (const f of ['common', 'home', 'workshop', 'contact', 'privacy']) {
  const { th, en } = (await import(`../src/i18n/${f}.ts`)).default;
  assert.deepEqual(shape(en), shape(th), `src/i18n/${f}.ts: จำนวนข้อความสองภาษาไม่เท่ากัน`);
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
for (const p of pages) for (const [, id] of readFileSync(p, 'utf8').matchAll(/href="(?:\/en)?\/workshop\/#([^"]+)"/g)) {
  assert(cards.some(c => c.startsWith(`${id}"`)), `${p}: ไม่มีเวิร์กช็อป #${id}`);
}
assert.equal(readFileSync('dist/workshop/index.html', 'utf8').includes('[รอข้อมูล]'), false, 'build เผยแพร่ต้องไม่มีช่องรอข้อมูล');
for (const p of walk('dist').filter(p => /\.(css|html)$/.test(p))) assert(!/animation:[^;}]*(scroll|view)\(/.test(readFileSync(p, 'utf8')), `${p}: ตัวย่อ CSS รวม animation-timeline เข้า shorthand เบราว์เซอร์จะทิ้งทั้งบรรทัด`);

// design system: ค่าใน DESIGN.md และแม่แบบต้องตรงกับ global.css ซึ่งเป็นต้นฉบับ
const design = readFileSync('DESIGN.md', 'utf8');
const problems = lint(design).findings.filter(f => f.severity === 'error' || /below|fails/i.test(f.message));
assert.deepEqual(problems, [], 'DESIGN.md ไม่ผ่านตัวตรวจ');
const css = readFileSync('src/styles/global.css', 'utf8');
const root = css.slice(css.indexOf(':root{'), css.indexOf('*{box-sizing'));
const yaml = design.split('---')[1];
const group = (text, name, indent) => {
  const rows = text.split('\n'), start = rows.indexOf(`${' '.repeat(indent)}${name}:`);
  assert(start >= 0, `DESIGN.md: ไม่พบ ${name}`);
  const end = rows.findIndex((l, i) => i > start && l.trim() && l.search(/\S/) <= indent);
  return rows.slice(start + 1, end < 0 ? undefined : end).join('\n');
};
const pairs = (text, indent) => Object.fromEntries([...text.matchAll(new RegExp(`^ {${indent}}([a-z-]+): "?([^"\\n]+)"?$`, 'gm'))].map(m => [m[1], m[2]]));
const max = v => v.match(/^clamp\(.*,([^,]+)\)$/)?.[1] ?? v; // DESIGN.md เก็บขนาดสูงสุดของค่าที่ยืดตามจอ
const first = {}; // ค่าแรกคือจอใหญ่ ค่าใน @media ที่ตามมาเป็นของมือถือ
for (const [, k, v] of root.matchAll(/--([a-z-]+):([^;}]+)/g)) first[k] ??= v;
const inCss = { brand: {}, light: {}, dark: {}, text: {}, rounded: {}, spacing: {} };
for (const [k, v] of Object.entries(first)) {
  const both = v.match(/^light-dark\((#\w+),(#\w+)\)$/);
  if (both) { inCss.light[k] = both[1]; inCss.dark[k] = both[2]; }
  else if (v.startsWith('#')) inCss.brand[k] = v;
  else if (k.startsWith('text-')) inCss.text[k.slice(5)] = max(v);
  else if (k.startsWith('radius-')) inCss.rounded[k.slice(7)] = v;
  else if (k.startsWith('space-')) inCss.spacing[k.slice(6)] = max(v);
}
const colors = group(yaml, 'colors', 0);
const { primary, ...brand } = pairs(colors, 2);
assert.equal(primary, brand.navy, 'DESIGN.md: primary ต้องเท่ากับ navy');
const text = Object.fromEntries([...group(yaml, 'typography', 0).matchAll(/^ {2}([a-z-]+):\n(?: {4}.*\n)*? {4}fontSize: (\S+)/gm)].map(m => [m[1], m[2]]));
assert.deepEqual({ brand, light: pairs(group(colors, 'light', 2), 4), dark: pairs(group(colors, 'dark', 2), 4), text, rounded: pairs(group(yaml, 'rounded', 0), 2), spacing: pairs(group(yaml, 'spacing', 0), 2) }, inCss, 'DESIGN.md ไม่ตรงกับ src/styles/global.css');
for (const p of walk('public/brand').filter(p => p.endsWith('.html'))) {
  for (const [, k, v] of readFileSync(p, 'utf8').matchAll(/--([a-z]+):(#\w+)/g)) assert.equal(v, inCss.brand[k], `${p}: --${k} ไม่ตรงกับ global.css`);
}

// ห้ามเขียนรหัสสีหรือขนาดตัวอักษรเองในหน้าเว็บ อนุญาต em, % และ cqi ที่อิงข้อความหรือภาพรอบตัว
const own = ['src/components/booking/', 'src/stageshow/', 'src/pages/admin/ads.astro']; // จอสาธิตและโฆษณาจำลอง ไม่อยู่ใน design system
// หน้าที่ยังไม่ย้าย ลบชื่อออกเมื่อย้ายแล้ว ห้ามเพิ่ม
const notYet = [
  'src/components/admin/Gate.astro',
  'src/pages/admin/brand/[...page].astro',
];
// เปิดธีมมืดแล้ว หน้าสาธารณะที่ใช้สีนอกระบบจะอ่านไม่ออก
assert(/^ *color-scheme:light dark;/m.test(root), 'global.css: ค่าเริ่มต้นต้องตามเครื่อง');
assert.deepEqual(notYet.filter(p => !p.includes('/admin/')), [], 'เปิดธีมมืดแล้ว notYet ต้องไม่มีหน้าสาธารณะ');
const darkOnly = [...css.matchAll(/:root(?:\[data-color-mode=dark\]|:not\(\[data-color-mode=light\]\))\{([^}]*)\}/g)].map(m => [...m[1].matchAll(/--[^;]+;/g)].join('\n'));
assert(darkOnly.length === 2 && darkOnly[0] && darkOnly[0] === darkOnly[1], 'global.css: ค่าของธีมมืดที่ไม่ใช่สีต้องเหมือนกันทั้งตอนเลือกเองและตามเครื่อง');
const raw = s => {
  const code = s.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  const color = (code.match(/(?<!&|href=["'`])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})\b(?!-)|\b(?:rgba?|hsla?|oklch)\([^)]*\)|(?:color|background|fill|stroke)(?::|=")\s*(?:white|black)\b/gi) ?? []);
  const size = [...code.matchAll(/font(?:-size)?:([^;}"`]*)/g)].filter(m => /\d(?:px|rem|vw|vh|pt)\b/.test(m[1])).map(m => m[0]);
  return [...color, ...size];
};
assert(raw('a{color:#fff}').length && raw('a{font:700 17px/1.2 x}').length && raw('a{font-size:clamp(1rem,2vw,2rem)}').length && raw('a{background:white}').length, 'ตัวตรวจค่านอกระบบไม่ทำงาน');
assert.deepEqual(raw('a{color:var(--text);font-size:var(--text-lead)} <a href="#course">x</a> b{font-size:.66em}'), []);
const outside = walk('src').filter(p => /\.(astro|css)$/.test(p) && p !== 'src/styles/global.css' && !own.some(o => p.startsWith(o))).map(p => [p, raw(readFileSync(p, 'utf8'))]).filter(([, r]) => r.length);
for (const [p, r] of outside) if (!notYet.includes(p)) { console.error(`${p}: ใช้ค่านอก design system ${r.join(' | ')}`); bad++; }
for (const p of notYet) if (!outside.some(([q]) => q === p)) { console.error(`${p}: ย้ายแล้ว ลบออกจาก notYet ได้`); bad++; }

console.log(`ตรวจ ${pages.length} หน้า พบปัญหา ${bad} จุด`);
process.exit(bad ? 1 : 0);
