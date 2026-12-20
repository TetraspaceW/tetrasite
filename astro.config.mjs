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
        // /comics/<number>/ are redirects to /comics/<slug>/
        && !/^\/comics\/\d+\/$/.test(pathname)
    },
  })],
  site: 'https://thetetra.space',
  trailingSlash: 'always',
  prefetch: true,
  // Fail the build on duplicate comic slugs or slugs that collide with other
  // routes (e.g. /comics/archive/), instead of silently dropping a page.
  prerenderConflictBehavior: 'error',
});