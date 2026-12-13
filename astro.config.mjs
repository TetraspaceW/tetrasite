// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), sitemap({
    filter: (page) => {
      const pathname = new URL(page).pathname;
      return !pathname.startsWith('/futarchy/') && pathname !== "/comics/"
    },
  })],
  site: 'https://thetetra.space',
  trailingSlash: 'always',
  prefetch: true,
});