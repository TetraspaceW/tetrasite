import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const comics = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/shoggoths' }),
  schema: ({ image }) => z.object({
    number: z.number(),
    // The URL is /comics/<slug>/. The glob loader also uses it as the entry id.
    // All-digit slugs are reserved for the /comics/<number>/ redirects.
    slug: z.string().regex(/^(?!\d+$)[A-Za-z0-9-]+$/),
    title: z.string(),
    image: image(),
    alt: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { comics };