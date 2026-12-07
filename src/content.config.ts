import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const events = defineCollection({
  loader: glob({ pattern: ['**/*.md', '!**/_*.md'], base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    venue: z.string().optional(),
    address: z.string().optional(),
    image: z.string().optional(),
    registerUrl: z.string().url().optional(),
    registerLabel: z.string().optional(),
    summary: z.string(),
  }),
});

export const collections = { events };
