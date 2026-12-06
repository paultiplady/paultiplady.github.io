import type { APIContext } from 'astro';
import { getEntries } from '../../lib';
import { feed } from '../../feed';
import { SITE } from '../../site.config';

export async function GET({ site }: APIContext) {
  return feed(site, await getEntries('til'), `${SITE.title}: TIL`);
}
