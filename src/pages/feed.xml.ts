import type { APIRoute } from 'astro';
import { legacyPosts } from '../data/legacy';

// คง /feed.xml เดิมไว้ให้คนที่ติดตามผ่าน RSS
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async ({ site }) => {
  const items = (await legacyPosts()).slice(0, 10).map(p => {
    const url = new URL(p.url, site).href;
    return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(p.date + 'T12:00:00+07:00').toUTCString()}</pubDate></item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>UX Academy</title><description>เข้าใจคน ออกแบบประสบการณ์ให้ดีขึ้น</description><link>${site}</link>
<atom:link href="${new URL('/feed.xml', site)}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
