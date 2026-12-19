import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const comics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/shoggoths' }),
  schema: ({ image }) => z.object({
    number: z.number(),
    title: z.string(),
    image: image(),
    alt: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { comics };