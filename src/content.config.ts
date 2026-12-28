import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    kind: z.string(),
    summary: z.string(),
    points: z.array(z.string()),
    tech: z.array(z.string()),
    code: z.url(),
    /** Optional: adds a "Try the live demo" button. */
    demo: z.url().optional(),
    /** Set to true to give the project its own page, written in the Markdown body. */
    caseStudy: z.boolean().default(false),
  }),
});

export const collections = { projects };
