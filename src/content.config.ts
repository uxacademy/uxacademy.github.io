import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// บทความเดิมจาก Jekyll (ปี 2014–2015) คง front matter เดิมไว้ ไม่บังคับ schema
export const collections = {
  posts: defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/posts' }) }),
};
