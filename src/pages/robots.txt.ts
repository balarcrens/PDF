import type { APIRoute } from 'astro';

const robotsTxt = `User-agent: *
Allow: /

# Google Favicon & Image Crawlers
User-agent: Googlebot-Image
Allow: /

# Google AdSense Crawlers
User-agent: Mediapartners-Google
Allow: /

User-agent: Google-Display-Ads-Bot
Allow: /

# Sitemaps
Sitemap: https://iflexpdf.online/sitemap-index.xml
Sitemap: https://iflexpdf.online/sitemap.xml
`;

export const GET: APIRoute = () => {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
