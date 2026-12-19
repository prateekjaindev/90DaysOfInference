import { defineConfig } from 'astro/config';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const buildDate = new Date();

export default defineConfig({
  site: 'https://90daysofinference.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/'),
      serialize: (item) => ({
        ...item,
        lastmod: buildDate.toISOString(),
        changefreq: ChangeFreqEnum.WEEKLY,
        priority: item.url === 'https://90daysofinference.com/' ? 1.0 : 0.8,
      }),
    }),
  ],
  markdown: {
    shikiConfig: { theme: 'github-dark-high-contrast' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
