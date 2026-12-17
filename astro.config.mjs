import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const rawBase = process.env.SITE_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

export default defineConfig({
  output: 'static',
  base,
  integrations: [react()],
  ...(process.env.SITE_URL ? { site: process.env.SITE_URL } : {}),
  build: {
    format: 'directory',
  },
});
