import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { loadContent, render } from './src/render.js';

const CONTENT = resolve(import.meta.dirname, 'src/data/content.json');

export default defineConfig({
  build: {
    rollupOptions: {
      input: { main: resolve(import.meta.dirname, 'index.html'), menu: resolve(import.meta.dirname, 'menu/index.html') },
    },
  },
  plugins: [{
    name: 'content-json',
    transformIndexHtml: { order: 'pre', handler: (html) => render(loadContent(CONTENT))(html) },
    configureServer(server) {
      server.watcher.add(CONTENT);
      server.watcher.on('change', (f) => f === CONTENT && server.ws.send({ type: 'full-reload' }));
    },
  }],
});
