import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeSiteLinks from './src/lib/rehype-site-links.mjs';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: { processor: unified({ rehypePlugins: [rehypeSiteLinks] }) },
  devToolbar: { enabled: false },
  server: { host: true },
});
