// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Por defecto se construye para el dominio definitivo (Hostinger).
// La copia de GitHub Pages pasa SITE_URL y BASE_PATH desde .github/workflows/deploy.yml.
const site = process.env.SITE_URL || 'https://beta8center.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/aviso-legal') && !page.includes('/politica-'),
    }),
  ],
});
