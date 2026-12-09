import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { CONTENT_DIR, assertContentDir } from './lib/content-dir.mjs';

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
    social: z.record(z.string(), z.string()).optional(),
  })
  .passthrough()
  .optional();

export const collections = {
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
    schema: loose.extend({ description: z.string().optional(), logo: z.string().optional(), logo_alt: z.string().optional(), details }),
  }),
};
