import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const phaseEnum = z.enum([
  'foundations',
  'serving-engines',
  'production',
  'scaling',
  'capstone',
]);

const days = defineCollection({
  loader: glob({
    base: '.',
    // drafts/ is a separate local repo, loaded only by `npm run dev`.
    pattern: ['src/content/days/**/*.md', ...(import.meta.env.DEV ? ['drafts/days/**/*.md'] : [])],
  }),
  schema: z.object({
    day: z.number().int().min(1).max(90),
    title: z.string().min(1),
    phase: phaseEnum,
    summary: z.string().min(1),
    publishedDate: z.coerce.date(),
    tags: z.array(z.string().min(1)).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { days };
