import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import sitemap from 'vite-plugin-sitemap'
import path from 'path'

const routes = [
  '/',
  '/about',
  '/samajkarya',
  '/gallery',
  '/news',
  '/contact',
  '/maddat',
  '/events',
  '/volunteer',
]

export default defineConfig({
  plugins: [
    react(),
    sitemap({
      hostname: process.env.VITE_SITE_URL || 'https://example.com',
      dynamicRoutes: routes,
      exclude: ['/admin', '/404'],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
          i18n: ['react-i18next', 'i18next'],
        },
      },
    },
  },
})
