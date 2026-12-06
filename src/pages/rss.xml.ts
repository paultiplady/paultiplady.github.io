import type { APIContext } from 'astro';
import { getEntries } from '../lib';
import { feed } from '../feed';

export async function GET({ site }: APIContext) {
  return feed(site, await getEntries());
}
