// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Ganti dengan domain final Anda agar canonical & OG tags benar.
  site: 'https://example.com',
  // Jangan minify HTML agar hasil build (dist/index.html) tetap mudah dibaca.
  compressHTML: false,
  i18n: {
    defaultLocale: 'id',
    locales: ['id', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
