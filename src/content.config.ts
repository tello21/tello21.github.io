import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const image = z.object({ src: z.string(), alt: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['personal', 'hackathon', 'university']),
    label: z.string(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
    summary: z.string(),
    role: z.string(),
    tech: z.array(z.string()).default([]),
    links: z
      .object({
        github: z.string().optional(),
        demo: z.string().optional(),
        pdf: z.string().optional(),
        pitch: z.string().optional(),
      })
      .nullish()
      .transform((v) => v ?? {}),
    gallery: z
      .object({
        layout: z.enum(['wide', 'grid']).default('grid'),
        images: z.array(image).min(1),
        mobile: z.array(image).optional(),
        mobileWidth: z.number().default(240),
      })
      .optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    topic: z.string(),
    date: z.string(),
    status: z.enum(['coming-soon', 'published']),
    order: z.number().default(100),
    summary: z.string(),
  }),
});

export const collections = { projects, articles };
