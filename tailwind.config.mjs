import tailwindcssMotion from 'tailwindcss-motion';
import tailwindcssIntersect from 'tailwindcss-intersect';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {},
  },
  plugins: [
    tailwindcssMotion,
    tailwindcssIntersect,
  ],
};
