import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const routes = [
  'about',
  'portfolio',
  'trading-technology',
  'contact',
  'privacy-policy',
  'terms-and-conditions',
];

function githubPagesRouteEntries() {
  return {
    name: 'github-pages-route-entries',
    apply: 'build',
    writeBundle(outputOptions) {
      const outputDirectory = resolve(outputOptions.dir || 'dist');
      const indexHtmlPath = resolve(outputDirectory, 'index.html');
      for (const route of routes) {
        const routeDirectory = resolve(outputDirectory, route);
        mkdirSync(routeDirectory, { recursive: true });
        copyFileSync(indexHtmlPath, resolve(routeDirectory, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  base: '/Arazyan-tech-company/',
  plugins: [react(), githubPagesRouteEntries()],
  server: {
    host: '0.0.0.0',
    port: 4173,
  },
});
