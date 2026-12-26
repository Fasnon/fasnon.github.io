import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  appType: 'mpa', 
  plugins: [vue()],
  server: {
    proxy: {
      '/writeups.json': {
        target: 'http://localhost:5174',
        changeOrigin: true,
      },
    },
  },
})
