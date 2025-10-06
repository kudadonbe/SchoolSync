import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'
import svgLoader from 'vite-svg-loader'

// https://vitejs.dev/config/

export default defineConfig({
  plugins: [vue(), vueDevTools(), tailwindcss(), svgLoader()],
  server: {
    // host: true, // Bind to all network interfaces (0.0.0.0)
    host: 'localhost', // Only bind to localhost (secure)
    port: 5173,
    strictPort: false,
    // Add CORS headers for development
    cors: true,
    // Enable proxy for development if needed
    proxy: {
      // Add any API proxies here if needed
    }
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
