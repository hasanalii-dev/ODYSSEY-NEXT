import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'pwa-cleanup-middleware',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (
            req.url &&
            (req.url.includes('pwa-entry-point-loaded') ||
              req.url.includes('workbox') ||
              req.url.includes('sw.js') ||
              req.url.includes('manifest'))
          ) {
            res.setHeader('Content-Type', 'application/javascript');
            res.end(`
              if (typeof self !== 'undefined' && self.registration) {
                self.registration.unregister();
              }
              if (typeof caches !== 'undefined') {
                caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))));
              }
            `);
            return;
          }
          next();
        });
      },
    },
  ],
})
