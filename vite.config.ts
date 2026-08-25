import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // 프론트와 서버가 함께 보는 규칙 (shared/rules)
      '@shared': path.resolve(__dirname, './shared'),
    },
  },
})
