import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Custom plugin to strip type="module" and crossorigin from script tags
// so the IIFE bundle works when opened via file:/// protocol
function removeModuleAttrs() {
  return {
    name: 'remove-module-attrs',
    transformIndexHtml(html) {
      return html
        .replace(/ type="module"/g, '')
        .replace(/ crossorigin/g, '')
        .replace(/<script src=/g, '<script defer src=')
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), removeModuleAttrs()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        inlineDynamicImports: true,
      },
    },
  },
})
