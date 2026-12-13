// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), sitemap({
    filter: (page) => !new URL(page).pathname.startsWith('/futarchy/'),
  })],
  site: 'https://thetetra.space',
  prefetch: true,
});