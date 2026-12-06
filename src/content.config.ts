import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One collection for everything. `kind` decides where an entry is listed.
//   post    - a normal write-up
//   til     - a short "today I learned" note
//   project - a note about something shipped; `link` points at the repo/app/artifact
//   link    - a link to something elsewhere, with a comment
const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['post', 'til', 'project', 'link']).default('post'),
    tags: z.array(z.string()).default([]),
    description: z.string().optional(),
    // External URL: the repo, Vercel app or Claude artifact the entry is about.
    link: z.string().url().optional(),
    // Drafts build only in PR previews and local dev, never in production.
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
