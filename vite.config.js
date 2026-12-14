import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { projects } from './src/data/projects.ts';

export default defineConfig({
  base: process.env.PORTFOLIO_BASE || "/",
  plugins: [
    tailwindcss(),
    {
      name: 'portfolio-static-routes',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const home = bundle['index.html'];
          if (home?.type !== 'asset') return;

          for (const route of ['contact', ...projects.map(({ id }) => `projects/${id}`)]) {
            this.emitFile({ type: 'asset', fileName: `${route}/index.html`, source: home.source });
          }
        },
      },
    },
  ],
});
