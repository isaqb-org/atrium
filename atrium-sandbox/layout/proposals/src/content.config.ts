import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { CONTENT_DIR, assertContentDir } from './lib/content-dir.mjs';
import { parseFaq } from './lib/faq.mjs';

assertContentDir();

const base = (folder: string) => pathToFileURL(path.join(CONTENT_DIR, 'content', folder) + '/');
// ids are the file path without .md, e.g. "about/association" or "arc42-dr-gernot-starke"
const generateId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');
const loose = z.object({ title: z.string() }).passthrough();

const details = z
  .object({
    address: z.array(z.string()).optional(),
    phone: z.string().optional(),
    email: z.string().optional(),
    website: z.string().optional(),
    accredited: z.array(z.string()).optional(),
    formats: z.array(z.string()).optional(),
    country: z.string().optional(),
    city: z.string().optional(),
    /** at most five, on networks the organisation chooses (atrium SRC-036) */
    // the snapshot holds a few entries that are no address: they are left out here. The real site should reject them.
    social: z.record(z.string(), z.string()).transform((s) => Object.fromEntries(Object.entries(s).filter(([, u]) => URL.canParse(u) && /^https?:/.test(u)))).refine((s) => Object.keys(s).length <= 5, 'A profile has at most five social media links').optional(),
    /** academic partners: curricula taught, as "Foundation" or a module code (atrium FR-025) */
    curricula: z.array(z.string()).optional(),
  })
  .passthrough()
  .optional();

// Blog posts and news items. Strict: a field that is not listed here, or a typo in one, fails the build.
const article = z.strictObject({
  title: z.string(),
  route: z.string().regex(/^\/(blog|news)\/[^/]+\/$/),
  /** one or two sentences: the teaser and the search engines show them */
  description: z.string(),
  date: z.string().regex(/^\d{4}-\d\d-\d\d/),
  posted_by: z.string().optional(),
  authors: z.array(z.strictObject({ name: z.string(), organisation: z.string().optional(), bio: z.string().optional(), photo: z.string().optional() })).default([]),
  categories: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  image_alt: z.string().optional(),
  // what the snapshot records about its source
  slug: z.string(), wp_type: z.string(), wp_id: z.number(), modified: z.string(), source_url: z.string(), fetched: z.string(),
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: ['blog/*.md', 'news/*.md'], base: pathToFileURL(path.join(CONTENT_DIR, 'content') + '/'), generateId }),
    schema: article,
  }),
  // the one long FAQ page of the snapshot, split into an entry per question
  faq: defineCollection({
    loader: {
      name: 'faq-entries',
      load: async ({ store, parseData, renderMarkdown }) => {
        store.clear();
        for (const { id, body, ...raw } of parseFaq(readFileSync(path.join(CONTENT_DIR, 'content/pages/faq.md'), 'utf8')))
          store.set({ id, data: await parseData({ id, data: raw }), body, rendered: await renderMarkdown(body) });
      },
    },
    schema: z.object({ question: z.string(), topic: z.string(), order: z.number() }),
  }),
  pages: defineCollection({
    loader: glob({ pattern: '**/*.md', base: base('pages'), generateId }),
    schema: loose.extend({ route: z.string().optional(), description: z.string().optional() }),
  }),
  providers: defineCollection({
    loader: glob({ pattern: '*.md', base: base('providers'), generateId }),
    schema: loose.extend({
      description: z.string().optional(),
      logo: z.string().optional(),
      logo_alt: z.string().optional(),
      isaqblocations: z.array(z.string()).optional(),
      details,
    }),
  }),
  academicPartners: defineCollection({
    loader: glob({ pattern: '*.md', base: base('academic-partners'), generateId }),
    schema: loose.extend({ logo: z.string().optional(), logo_alt: z.string().optional(), details }),
  }),
  certBodies: defineCollection({
    loader: glob({ pattern: '*.md', base: base('cert-bodies'), generateId }),
    schema: loose.extend({
      description: z.string().optional(), logo: z.string().optional(), logo_alt: z.string().optional(), details,
      isaqbexamtypes: z.array(z.string()).optional(),
      // atrium FR-018; the snapshot does not have them yet
      levels: z.array(z.string()).optional(), languages: z.array(z.string()).optional(), countries: z.array(z.string()).optional(),
    }),
  }),
};
