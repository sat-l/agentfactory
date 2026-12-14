import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One folder per app: src/content/apps/<slug>/index.md (+ screenshots next to it).
const apps = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/apps' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      credit: z.string().optional(), // shown under the tagline, e.g. who built it
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/, 'use "owner/name"'),
      web: z.string().url().optional(), // live web app URL
      download: z.union([z.literal('releases'), z.string().url()]).optional(), // 'releases' = GitHub latest release
      platforms: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      status: z.enum(['live', 'beta', 'wip', 'archived']).default('live'),
      featured: z.boolean().default(false),
      added: z.coerce.date(),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

export const collections = { apps };
