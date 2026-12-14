// @ts-check
import { defineConfig } from 'astro/config';
import { site } from './src/site.config.ts';

// Served from the `agentfactory` repo's GitHub Pages: https://sat-l.github.io/agentfactory
// Apps live at /agentfactory/apps/<slug>/. The base must match the repo name.
export default defineConfig({
  site: `https://${site.githubUser}.github.io`,
  base: '/agentfactory',
  trailingSlash: 'always',
});
