import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        date: z.coerce.date(),
        summary: z.string().max(200),
        category: z.enum(['Project', 'Research', 'Learning']),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
        repo: z.string().url().optional(),
      })
      .superRefine((post, context) => {
        if (post.cover && (!post.coverAlt || post.coverAlt.trim().length === 0)) {
          context.addIssue({
            code: 'custom',
            message: 'coverAlt is required when cover is set',
            path: ['coverAlt'],
          });
        }
      }),
});

export const collections = { posts };
