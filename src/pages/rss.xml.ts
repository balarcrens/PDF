import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async (context) => {
  const guides = await getCollection('guides', ({ data }) => !data.draft);
  const sortedGuides = guides.sort(
    (a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime()
  );

  return rss({
    title: 'iFlexPDF Document Guides & Educational Articles',
    description: 'Independent educational articles on PDF technology, file extensions, document formats, OCR, and document troubleshooting.',
    site: context.site || 'https://iflexpdf.online',
    items: sortedGuides.map((guide) => ({
      title: guide.data.title,
      pubDate: guide.data.publishedDate,
      description: guide.data.description,
      link: `/guides/${guide.slug}/`,
      categories: [guide.data.category],
    })),
    customData: `<language>en-us</language>`,
  });
};
