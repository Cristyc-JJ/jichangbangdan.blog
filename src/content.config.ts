import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['行业动态', '客户端教程', '资料更新', '选购指南']),
    publishedAt: z.string(),
    updatedAt: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const reports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reports' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    month: z.number(),
    period: z.string(),
    summary: z.string(),
    publishedAt: z.string(),
    sampleCount: z.number().nullable().default(null),
    status: z.enum(['published', 'preparing']).default('preparing'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { news, reports };
