import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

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
  site: 'https://iflexpdf.online',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeResponsiveTables],
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/404.html'),
      serialize(item) {
        const path = new URL(item.url).pathname;
        item.lastmod = new Date().toISOString();

        if (path === '/') {
          item.changefreq = 'daily';
          item.priority = 1.0;
        } else if (path === '/file-extensions/') {
          item.changefreq = 'weekly';
          item.priority = 0.95;
        } else if (
          [
            '/pdf-guides/',
            '/file-formats/',
            '/image-formats/',
            '/document-technology/',
            '/document-security/',
            '/document-troubleshooting/',
            '/document-management/',
          ].includes(path)
        ) {
          item.changefreq = 'weekly';
          item.priority = 0.9;
        } else if (path.startsWith('/guides/')) {
          item.changefreq = 'monthly';
          item.priority = 0.85;
        } else if (['/privacy-policy/', '/terms-and-conditions/', '/disclaimer/'].includes(path)) {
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
