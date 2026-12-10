import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

const SITE_URL = 'https://iflexpdf.online';

const CATEGORY_PATHS = new Set([
  '/pdf-guides/',
  '/file-formats/',
  '/image-formats/',
  '/document-technology/',
  '/document-security/',
  '/document-troubleshooting/',
  '/document-management/',
]);

const EDITORIAL_PATHS = new Set([
  '/about/',
  '/editorial-policy/',
  '/ai-disclosure/',
  '/fact-checking-methodology/',
  '/corrections-policy/',
  '/contact/',
]);

const LEGAL_PATHS = new Set([
  '/privacy-policy/',
  '/terms-and-conditions/',
  '/disclaimer/',
]);

/**
 * Reads published guide frontmatter dates so the XML sitemap includes accurate
 * per-guide and per-category `<lastmod>` timestamps.
 */
function loadGuideSitemapMetadata() {
  const guidesDir = path.resolve(process.cwd(), 'src/content/guides');
  const guideLastmodByPath = new Map();
  const categoryLatestTime = new Map();
  let latestSiteTime = 0;

  if (!fs.existsSync(guidesDir)) {
    return { guideLastmodByPath, categoryLatestByPath: new Map(), siteLatestDate: undefined };
  }

  for (const file of fs.readdirSync(guidesDir)) {
    if (!file.endsWith('.md')) continue;

    const raw = fs.readFileSync(path.join(guidesDir, file), 'utf8');
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!fmMatch) continue;

    const fm = fmMatch[1];
    if (/^draft:\s*true\s*$/m.test(fm)) continue;

    const categoryMatch = fm.match(/^category:\s*['"]?([a-z0-9-]+)['"]?\s*$/m);
    const updatedMatch = fm.match(/^updatedDate:\s*['"]?([^\r\n'"]+)['"]?\s*$/m);
    const publishedMatch = fm.match(/^publishedDate:\s*['"]?([^\r\n'"]+)['"]?\s*$/m);

    const rawDate = updatedMatch?.[1] || publishedMatch?.[1];
    if (!rawDate) continue;

    const parsedDate = new Date(rawDate);
    if (Number.isNaN(parsedDate.getTime())) continue;

    const iso = parsedDate.toISOString();
    const time = parsedDate.getTime();
    const slug = file.replace(/\.md$/, '');

    guideLastmodByPath.set(`/guides/${slug}/`, iso);

    if (categoryMatch?.[1]) {
      const catPath = `/${categoryMatch[1]}/`;
      const prev = categoryLatestTime.get(catPath) ?? 0;
      if (time > prev) categoryLatestTime.set(catPath, time);
    }

    if (time > latestSiteTime) latestSiteTime = time;
  }

  const categoryLatestByPath = new Map();
  for (const [catPath, time] of categoryLatestTime.entries()) {
    categoryLatestByPath.set(catPath, new Date(time).toISOString());
  }

  const siteLatestDate = latestSiteTime > 0 ? new Date(latestSiteTime).toISOString() : undefined;
  return { guideLastmodByPath, categoryLatestByPath, siteLatestDate };
}

const { guideLastmodByPath, categoryLatestByPath, siteLatestDate } = loadGuideSitemapMetadata();

/**
 * Rehype plugin that wraps every Markdown <table> in a scrollable
 * `.table-container` wrapper so wide tables never overflow mobile viewports.
 */
function rehypeResponsiveTables() {
  return (tree) => {
    const wrapTables = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child && child.type === 'element' && child.tagName === 'table') {
          node.children[i] = {
            type: 'element',
            tagName: 'div',
            properties: {
              className: ['table-container'],
              role: 'region',
              tabIndex: 0,
              'aria-label': 'Scrollable data table',
            },
            children: [child],
          };
        } else {
          wrapTables(child);
        }
      }
    };
    wrapTables(tree);
  };
}

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    rehypePlugins: [rehypeResponsiveTables],
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return (
          pathname !== '/404/' &&
          pathname !== '/404.html' &&
          pathname !== '/500/' &&
          pathname !== '/500.html'
        );
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname;

        if (pathname === '/') {
          item.changefreq = 'weekly';
          item.priority = 1.0;
          if (siteLatestDate) item.lastmod = siteLatestDate;
        } else if (pathname === '/file-extensions/' || pathname === '/tools/') {
          item.changefreq = 'weekly';
          item.priority = 0.9;
        } else if (CATEGORY_PATHS.has(pathname)) {
          item.changefreq = 'weekly';
          item.priority = 0.9;
          const catDate = categoryLatestByPath.get(pathname);
          if (catDate) item.lastmod = catDate;
        } else if (pathname.startsWith('/guides/')) {
          item.changefreq = 'monthly';
          item.priority = 0.8;
          const guideDate = guideLastmodByPath.get(pathname);
          if (guideDate) item.lastmod = guideDate;
        } else if (EDITORIAL_PATHS.has(pathname)) {
          item.changefreq = 'monthly';
          item.priority = 0.5;
        } else if (pathname === '/sitemap/') {
          item.changefreq = 'weekly';
          item.priority = 0.4;
          if (siteLatestDate) item.lastmod = siteLatestDate;
        } else if (LEGAL_PATHS.has(pathname)) {
          item.changefreq = 'yearly';
          item.priority = 0.3;
        } else {
          item.changefreq = 'monthly';
          item.priority = 0.5;
        }

        return item;
      },
    }),
  ],
});
