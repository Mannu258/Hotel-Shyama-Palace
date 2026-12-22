import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Netlify sets URL to the site's address at build time. Set SITE_URL to override it.
const siteUrl = (process.env.SITE_URL ?? process.env.URL ?? '').replace(/\/$/, '')

export default defineConfig({
  plugins: [
    react(),
    { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl) },
  ],
  server: {
    port: 5173,       // default dev port
    host: '0.0.0.0',  // accessible on LAN
  },
  resolve: {
    alias: {
      '@': '/src',
    },
    dedupe: ['react', 'react-dom'],
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      // The trek page has its own HTML file so search engines and link previews get its own title and image.
      input: ['index.html', 'gulabi-kantha-trek/index.html'],
    },
  },
})
