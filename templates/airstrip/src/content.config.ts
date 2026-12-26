import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  routes: defineCollection({
    loader: glob({ base: './src/content/routes', pattern: '*.json' }),
    schema: z.object({
      title: z.string(),
      code: z.string(),
      category: z.string(),
      summary: z.string(),
      spec: z.string(),
    nm: z.number(),
    cruiseKts: z.number(),
    maxPayloadKg: z.number(),
    charterUsd: z.number(),
    emptySeatUsd: z.number(),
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
