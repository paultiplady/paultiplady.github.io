#!/usr/bin/env node
// Create an empty entry with frontmatter only. The body is yours to write.
//   npm run new -- til "Title" [--tags a,b] [--link https://...] [--publish]
// Kinds: post | til | project | link. New entries start as drafts unless --publish.
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const flags = {};
const pos = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--publish') flags.publish = true;
  else if (args[i].startsWith('--')) flags[args[i].slice(2)] = args[++i];
  else pos.push(args[i]);
}
const kinds = ['post', 'til', 'project', 'link'];
let kind = 'post';
if (kinds.includes(pos[0])) kind = pos.shift();
const title = pos.join(' ').trim();
if (!title) {
  console.error('usage: npm run new -- [post|til|project|link] "Title" [--tags a,b] [--link URL] [--publish]');
  process.exit(1);
}
const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const dir = 'src/content/posts';
mkdirSync(dir, { recursive: true });
const file = join(dir, `${date}-${slug}.md`);
if (existsSync(file)) { console.error(`exists: ${file}`); process.exit(1); }
const tags = (flags.tags || '').split(',').map((t) => t.trim()).filter(Boolean);
const lines = [
  '---',
  `title: ${JSON.stringify(title)}`,
  `date: ${date}`,
  `kind: ${kind}`,
  `tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
  ...(flags.link ? [`link: ${flags.link}`] : []),
  `draft: ${flags.publish ? 'false' : 'true'}`,
  '---',
  '',
  '',
];
writeFileSync(file, lines.join('\n'));
console.log(file);
