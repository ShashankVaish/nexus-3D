import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [
    {
      name: 'strip-three-stdlib-source-map-references',
      transform(code, id) {
        if (id.includes('/node_modules/three-stdlib/') && id.endsWith('.js')) {
          return {
            code: code.replace(/\n?\/\/#[ \t]*sourceMappingURL=.*$/gm, ''),
            map: null,
          }
        }

        return null
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  server: {
    hmr: {
      overlay: false,
    },
  },
  optimizeDeps: {
    exclude: ['three-stdlib'],
  },
})