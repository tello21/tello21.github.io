// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Pages the deploy workflow passes the real address and sub-path.
// Locally both fall back to the root, so `npm run dev` just works.
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
});
