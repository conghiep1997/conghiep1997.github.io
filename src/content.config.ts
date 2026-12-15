import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    lang: z.enum(['en', 'vi']),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
    related: z.array(z.string()).default([]),
    mermaid: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    status: z.enum(['planned', 'active', 'completed']),
    lang: z.enum(['en', 'vi']),
    category: z.string().min(1),
    technologies: z.array(z.string()).default([]),
    repository: z.httpUrl().optional(),
    demo: z.httpUrl().optional(),
    functionalRequirements: z.array(z.string()).default([]),
    nonFunctionalRequirements: z.array(z.string()).default([]),
    architecture: z.string().default(''),
    databaseDesign: z.string().default(''),
    apiDesign: z.string().default(''),
    mermaid: z.array(z.string()).default([]),
    decisions: z.array(z.string()).default([]),
    alternatives: z.array(z.string()).default([]),
    security: z.array(z.string()).default([]),
    testing: z.array(z.string()).default([]),
    performance: z.array(z.string()).default([]),
    deployment: z.string().default(''),
    screenshots: z.array(z.string()).default([]),
    limitations: z.array(z.string()).default([]),
    lessons: z.array(z.string()).default([]),
    futureWork: z.array(z.string()).default([]),
    aiDisclosure: z.string().min(1),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lab' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    lang: z.enum(['en', 'vi']),
    status: z.enum(['planned', 'implemented']),
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    problem: z.string().min(1),
    implementation: z.string().min(1),
    whyItWorks: z.string().min(1),
    tradeoffs: z.array(z.string()).default([]),
    testCases: z.array(z.string()).default([]),
    commonMistakes: z.array(z.string()).default([]),
    repository: z.httpUrl().optional(),
  }),
});

export const collections = { blog, projects, lab };
