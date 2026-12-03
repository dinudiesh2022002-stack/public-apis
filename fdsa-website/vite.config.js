import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // three.js only lives in the lazily loaded ImplantScene chunk
  build: { chunkSizeWarningLimit: 1200 },
})
