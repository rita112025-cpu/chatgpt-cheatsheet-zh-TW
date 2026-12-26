import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/chatgpt-cheatsheet-zh-TW/',
  build: {
    rollupOptions: {
      input: { main: 'index.html', math: 'math/index.html' },
    },
  },
})
