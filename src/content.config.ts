import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_NAMES } from './lib/categories';

const optionalText = z.string().optional().default('');

const ifYouGoSchema = z
  .object({
    dates: optionalText,
    hours: optionalText,
    address: optionalText,
    admission: optionalText,
    parking: optionalText,
    website: optionalText,
  })
  .optional();

const sourceSchema = z.union([
  z.string(),
  z.object({
    label: z.string().optional(),
    url: z.string(),
  }),
]);

const articles = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
  }),
  schema: z.object({
    title: z.string().min(1),
    subhead: z.string().min(1),
    category: z.enum(CATEGORY_NAMES),
    published_date: z.coerce.date(),
    last_verified: z.coerce.date(),
    city: optionalText,
    county: optionalText,
    official_url: optionalText,
    featured_image: optionalText,
    featured_image_alt: optionalText,
    draft: z.boolean().default(true),
    author: z.string().default('EDSS Florida Newsroom'),
    if_you_go: ifYouGoSchema,
    sources: z.array(sourceSchema).optional().default([]),
  }),
});

export const collections = { articles };
