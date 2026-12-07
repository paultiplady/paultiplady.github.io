import { getCollection, type CollectionEntry } from 'astro:content';

export type Entry = CollectionEntry<'posts'>;

const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getEntries(kind?: Entry['data']['kind']): Promise<Entry[]> {
  const all = await getCollection('posts', ({ data }) => showDrafts || !data.draft);
  return all
    .filter((e) => !kind || e.data.kind === kind)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Filenames are YYYY-MM-DD-slug.md; URLs drop the date prefix.
export function slugOf(e: Entry): string {
  return e.id.replace(/^.*\//, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function entryUrl(e: Entry): string {
  return url(`posts/${slugOf(e)}/`);
}

export function tagUrl(tag: string): string {
  return url(`tags/${encodeURIComponent(tag)}/`);
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export const isPreview = process.env.SHOW_DRAFTS === 'true';
