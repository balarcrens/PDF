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
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
});
