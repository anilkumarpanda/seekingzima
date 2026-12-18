// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { isListed } from './src/lib/visibility.mjs';

export default defineConfig({
  site: 'https://anilpanda.com',
  output: 'server',
  redirects: { '/notes': '/thoughts' },
  adapter: vercel(),
  integrations: [mdx(), sitemap({ filter: url => isListed(new URL(url).pathname) })],
  vite: {
    plugins: [tailwindcss()],
  },
});
