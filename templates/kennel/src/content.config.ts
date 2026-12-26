import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  provisions: defineCollection({
    loader: glob({ base: './src/content/provisions', pattern: '*.json' }),
    schema: z.object({
      title: z.string(),
      code: z.string(),
      category: z.string(),
      summary: z.string(),
      spec: z.string(),
    kcalPer100g: z.number(),
    species: z.string(),
    priceCents: z.number(),
    servings: z.number(),
    caution: z.string(),
    }),
  }),
  plans: defineCollection({
    loader: glob({ base: './src/content/plans', pattern: '*.json' }),
    schema: z.object({
      order: z.number(),
      planKey: z.string(),
      name: z.string(),
      price: z.string(),
      unit: z.string(),
      blurb: z.string(),
      perks: z.array(z.string()),
    }),
  }),
};
