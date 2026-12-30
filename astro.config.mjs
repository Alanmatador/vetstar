// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANTE: cambia "site" por el dominio real antes de publicar.
// Se usa para generar URLs canónicas, Open Graph y el sitemap.xml.
export default defineConfig({
  site: 'https://alanmatador.github.io',
  base: '/vetstar',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
