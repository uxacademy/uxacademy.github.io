import { getCollection } from 'astro:content';

// สร้าง URL แบบเดิมของ Jekyll: /:categories/:year/:month/:day/:title/
// เพื่อให้ลิงก์เก่าทุกเรื่องยังเปิดได้ที่เดิม
export async function legacyPosts() {
  const posts = await getCollection('posts');
  return posts
    .map(post => {
      const d = post.data as Record<string, any>;
      const raw = d.date instanceof Date ? new Date(d.date.getTime() + 7 * 36e5).toISOString() /* เวลาไทย เหมือน timezone ใน _config.yml เดิม */ : String(d.date);
      const [, y, m, day] = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)!;
      const date = `${y}-${m.padStart(2, '0')}-${day.padStart(2, '0')}`;
      const cats = String(d.categories ?? '').toLowerCase().split(/\s+/).filter(Boolean);
      const file = post.filePath!.split('/').pop()!.replace(/\.md$/, '');
      const slug = file.replace(/^\d{4}-\d{1,2}-\d{1,2}-/, '');
      const path = [...cats, ...date.split('-'), slug].join('/');
      const author = typeof d.author === 'string' ? d.author : d.author?.name;
      return { post, path, url: `/${path}/`, date, title: String(d.title).replace(/\*/g, ''), author: author as string | undefined };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const thaiDate = (iso: string) =>
  new Date(iso + 'T12:00:00+07:00').toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });

export const PER_PAGE = 10; // เท่ากับ paginate เดิม จึงมี /blog/page2/
