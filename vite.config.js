import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// This is configured for the GitHub Pages user site repository:
// https://github.com/shiyalnayan2005/shiyalnayan2005.github.io
export default defineConfig({
  plugins: [react()],
  base: '/nayan-portfolio/',
});
