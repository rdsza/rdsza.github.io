import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

import { site } from '../data/site';
import { url } from '../lib/url';

export async function GET(context: APIContext) {
  const notes = (await getCollection('notes'))
    .filter((e) => !e.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: `${site.name} — Writing`,
    description:
      'Technical notes on machine learning for scientific imaging: manifold learning, low-SNR detection, and the systems that make them run.',
    site: context.site ?? 'https://rdsza.github.io',
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.summary,
      pubDate: note.data.date,
      link: url(`/writing/${note.id}/`),
      categories: note.data.tags,
    })),
    customData: '<language>en-gb</language>',
  });
}
