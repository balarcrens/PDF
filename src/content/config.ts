import { defineCollection, z } from 'astro:content';

const guidesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      'pdf-guides',
      'file-formats',
      'image-formats',
      'document-technology',
      'document-security',
      'document-troubleshooting',
      'document-management',
    ]),
    categoryLabel: z.string().optional(),
    publishedDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('iFlexPDF Editorial Team'),
    authorRole: z.string().default('Document Technology Specialist'),
    featuredImage: z.string().optional(),
    imageAlt: z.string().optional(),
    readingTime: z.string().default('6 min read'),
    tags: z.array(z.string()).default([]),
    keywords: z.array(z.string()).default([]),
    primaryKeyword: z.string().optional(),
    searchIntent: z.string().optional(),
    draft: z.boolean().default(false),
    references: z.array(
      z.object({
        title: z.string(),
        url: z.string(),
      })
    ).optional(),
  }),
});

export const collections = {
  guides: guidesCollection,
};
