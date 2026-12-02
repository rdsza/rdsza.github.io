import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* =============================================================================
   Content schemas
   -----------------------------------------------------------------------------
   Every field is validated at build time. A missing figure, a malformed date,
   or a typo'd category fails the build with a message naming the file — which
   is the whole point: you cannot silently ship a broken page.

   To add content, drop a new markdown file into the matching folder under
   src/content/. Images go NEXT TO the markdown that uses them and are
   referenced with a relative path (e.g. `figure: ./landscape.png`); Astro
   resizes, compresses and reformats them at build time.
   ========================================================================== */

/** Research themes. Drive both the homepage cards and /research/. */
const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short label for cards and nav. Falls back to `title`. */
      shortTitle: z.string().optional(),
      /** Controls ordering on the homepage and /research/. Lower comes first. */
      order: z.number(),
      /** One or two sentences. Shown on the homepage card. */
      summary: z.string(),
      figure: image().optional(),
      figureAlt: z.string().optional(),
      figureCredit: z.string().optional(),
      /** Short keyword chips shown under the card. */
      keywords: z.array(z.string()).default([]),
      /** Show as a card on the homepage. Set false for background sections. */
      card: z.boolean().default(true),
    }),
});

/** Journal articles, preprints, conference papers. */
const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Full author list in order. Your own name is bolded automatically. */
      authors: z.array(z.string()),
      venue: z.string(),
      /** Compact venue label for lists, e.g. 'Science'. Falls back to venue. */
      venueShort: z.string().optional(),
      date: z.coerce.date(),
      doi: z.string().optional(),
      paperUrl: z.string().url().optional(),
      codeUrl: z.string().url().optional(),
      /** Grouping on /publications/. */
      category: z.enum(['methods', 'applications', 'earlier']),
      /** Your authorship role — search committees look for this. */
      role: z
        .enum(['first', 'co-first', 'corresponding', 'contributing'])
        .default('contributing'),
      /**
       * One sentence in your own voice: what YOU did on this paper.
       * The single highest-value field on the site for a faculty search.
       */
      contribution: z.string().optional(),
      /** Show on the homepage 'selected work' list. */
      selected: z.boolean().default(false),
      figure: image().optional(),
      figureAlt: z.string().optional(),
    }),
});

/** Talks, posters, invited seminars, short courses. Also feeds the CV. */
const talks = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }),
  schema: () =>
    z.object({
      title: z.string(),
      type: z.enum(['Talk', 'Invited talk', 'Poster', 'Short course', 'Seminar']),
      event: z.string(),
      location: z.string(),
      date: z.coerce.date(),
      /** Link to the event, abstract, or recording. */
      eventUrl: z.string().url().optional(),
      /** Path under /public, e.g. '/slides/mm2025.pdf'. */
      slidesUrl: z.string().optional(),
      selected: z.boolean().default(false),
      /** Keep out of the listing until the details are confirmed. */
      draft: z.boolean().default(false),
    }),
});

/** Technical notes / blog. */
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      /** Shown in the index list and used as the meta description. */
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      /** Set true to keep a note out of the index and the RSS feed. */
      draft: z.boolean().default(false),
      figure: image().optional(),
      figureAlt: z.string().optional(),
    }),
});

/** Scientific visualisation, VR, figure and animation work. */
const visuals = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/visuals' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      image: image(),
      imageAlt: z.string(),
      /** e.g. 'Open Science Day, Hamburg' */
      context: z.string().optional(),
      tools: z.array(z.string()).default([]),
      /** Optional external link — video, demo, writeup. */
      link: z.string().url().optional(),
      featured: z.boolean().default(false),
    }),
});

/** Teaching, mentoring and outreach entries. */
const teaching = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/teaching' }),
  schema: () =>
    z.object({
      title: z.string(),
      kind: z.enum(['course', 'mentoring', 'outreach', 'workshop']),
      role: z.string(),
      institution: z.string().optional(),
      dates: z.string(),
      /** Sort key — higher appears first within a kind. */
      order: z.number().default(0),
      summary: z.string().optional(),
      /** For mentoring entries: what they worked on, and what came of it. */
      project: z.string().optional(),
      outcome: z.string().optional(),
      current: z.boolean().default(false),
    }),
});

export const collections = { research, publications, talks, notes, visuals, teaching };
