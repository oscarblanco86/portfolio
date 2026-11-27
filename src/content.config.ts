import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // una línea: qué es y para quién
    problem: z.string(), // el problema que resuelve
    role: z.string(),
    year: z.number(),
    status: z.enum(['en-desarrollo', 'en-produccion', 'completado']),
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]), // logros o métricas clave
    repo: z.string().optional(),
    demo: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    draft: z.boolean().default(false), // true = no se publica
  }),
});

export const collections = { projects };
