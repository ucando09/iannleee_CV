// Makes posts/index.json from the Markdown files in posts/.
// Vercel runs this on every upload, so adding a post is just adding a file.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('./posts/', import.meta.url);
const seen = new Set();
const posts = readdirSync(dir)
  .filter((f) => f.toLowerCase().endsWith('.md') && !f.startsWith('_'))
  .map((file) => {
    const raw = readFileSync(new URL(file, dir), 'utf8').replace(/^﻿/, '');
    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
    const meta = {};
    if (fm) for (const line of fm[1].split(/\r?\n/)) {
      const m = /^([A-Za-z]+)\s*:\s*(.*)$/.exec(line);
      if (m) meta[m[1].toLowerCase()] = m[2].trim().replace(/^["']|["']$/g, '');
    }
    const body = fm ? raw.slice(fm[0].length) : raw;
    const inName = /^(\d{4}-\d{2}-\d{2})/.exec(file);
    const date = /^\d{4}-\d{2}-\d{2}$/.test(meta.date || '') ? meta.date : inName ? inName[1] : '1970-01-01';
    const h1 = /^#\s+(.+)$/m.exec(body);
    const title = meta.title || (h1 && h1[1].trim()) || file.replace(/\.md$/i, '');
    let slug = file.replace(/\.md$/i, '').replace(/^\d{4}-\d{2}-\d{2}-?/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || date;
    let n = 2; const base = slug;
    while (seen.has(slug)) slug = base + '-' + n++;
    seen.add(slug);
    return { slug, title, date, file };
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

writeFileSync(new URL('index.json', dir), JSON.stringify(posts, null, 1) + '\n');
console.log('posts/index.json: ' + posts.length + ' post' + (posts.length === 1 ? '' : 's'));
