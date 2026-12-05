// @ts-check
import { defineConfig } from 'astro/config';

// `base` lets the site live under a sub-path, such as GitHub Pages at /Brand-voice.
export default defineConfig({
  site: process.env.SITE_URL,
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
});
