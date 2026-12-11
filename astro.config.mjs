// @ts-check
import { defineConfig, sharpImageService } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  site: 'https://thetetra.space',
  image: {
    service: sharpImageService({ webp: { lossless: true } }),
  },
});