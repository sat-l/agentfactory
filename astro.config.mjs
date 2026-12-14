// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

// Served from the `factory` repo's GitHub Pages: https://sat-l.github.io/factory
// Apps live at /factory/apps/<slug>/. The base must match the repo name.
export default defineConfig({
  site: `https://${site.githubUser}.github.io`,
  base: '/factory',
  trailingSlash: 'always',
});
