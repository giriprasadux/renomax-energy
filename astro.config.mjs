import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://renomaxenergy.com',
  // Empty for the real domain; '/renomax-energy' for the GitHub Pages review build (set in the deploy workflow).
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'auto' },
  server: { port: 4321 },
  devToolbar: { enabled: false },
});
