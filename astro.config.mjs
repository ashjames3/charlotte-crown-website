import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.charlottecrown.org',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
