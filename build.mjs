// Vercel runs this on every upload. It puts the finished site in public/:
// the page, the study record, the map library, and the posts with a freshly made list of them.
// Adding a post is just adding a file to posts/.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('./', import.meta.url);
const out = new URL('./public/', root);
const postsDir = new URL('./posts/', root);

const seen = new Set();
const posts = readdirSync(postsDir)
  .filter((f) => f.toLowerCase().endsWith('.md') && !f.startsWith('_'))
  .map((file) => {
    const raw = readFileSync(new URL(file, postsDir), 'utf8').replace(/^﻿/, '');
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

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(new URL('./index.html', root), new URL('./index.html', out));
cpSync(new URL('./focus/', root), new URL('./focus/', out), { recursive: true });
cpSync(new URL('./vendor/', root), new URL('./vendor/', out), { recursive: true });   // the map library, served from this site
cpSync(postsDir, new URL('./posts/', out), { recursive: true, filter: (src) => !/[\\/]_[^\\/]*$/.test(src) && !/[\\/]\.gitkeep$/.test(src) });
writeFileSync(new URL('./posts/index.json', out), JSON.stringify(posts, null, 1) + '\n');
console.log('public/ is ready: ' + posts.length + ' post' + (posts.length === 1 ? '' : 's'));
