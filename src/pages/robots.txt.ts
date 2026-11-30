import type { APIRoute } from 'astro';

const robotsTxt = `User-agent: *
Allow: /

# Sitemaps
Sitemap: https://iflexpdf.online/sitemap-index.xml
Sitemap: https://iflexpdf.online/sitemap-0.xml
`;

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
