// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import media from './integrations/media.mjs';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.runaxinstitute.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  integrations: [react(), media]
});
