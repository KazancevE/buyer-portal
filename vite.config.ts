import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Relative base keeps the SPA and PDF link working both locally
  // and on GitHub Pages at https://kazanceve.github.io/buyer-portal/
  base: './',
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
