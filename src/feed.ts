import rss from '@astrojs/rss';
import { SITE } from './site.config';
import { entryUrl, type Entry } from './lib';

export function feed(site: URL | undefined, entries: Entry[], title = SITE.title) {
  return rss({
    title,
    description: SITE.description || title,
    site: new URL(import.meta.env.BASE_URL, site!).href,
    items: entries.map((e) => ({
      title: e.data.title,
      pubDate: e.data.date,
      description: e.data.description,
      link: entryUrl(e),
      categories: [e.data.kind, ...e.data.tags],
    })),
  });
}
