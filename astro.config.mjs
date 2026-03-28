// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import node from '@astrojs/node';
import sanity from '@sanity/astro';

import { loadSanityEnv, studioBasePath } from './sanity.shared.js';

const sanityEnv = loadSanityEnv();

// https://astro.build/config
export default defineConfig({
  adapter: node({
    mode: 'standalone',
  }),
  security: {
    checkOrigin: false,
  },
  server: {
    host: true,
    allowedHosts: ['localhost', '127.0.0.1', '24.199.82.185', 'cloud.curruxvision.com'],
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['@sanity/visual-editing/*'],
    },
    server: {
      fs: {
        allow: ['../..'],
      },
    },
  },
  integrations: [
    sanity({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: false,
      studioBasePath,
    }),
    react(),
  ],
});