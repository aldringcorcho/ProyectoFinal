import path from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// Preact (≈10 KB) en lugar de React DOM (≈185 KB): el código sigue usando la API
// de React; los alias redirigen 'react' y 'react-dom' a preact/compat.
export default defineConfig({
  plugins: [tailwindcss()],
  esbuild: { jsx: 'automatic', jsxImportSource: 'preact' },
  resolve: {
    alias: [
      { find: '@', replacement: path.resolve(__dirname, './src') },
      { find: /^react-dom\/server$/, replacement: 'preact-render-to-string' },
      { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
      { find: /^react-dom$/, replacement: 'preact/compat' },
      { find: /^react\/jsx-runtime$/, replacement: 'preact/jsx-runtime' },
      { find: /^react$/, replacement: 'preact/compat' },
    ],
  },
  ssr: { noExternal: ['lucide-react'] },
  build: { target: 'es2022', cssCodeSplit: false, modulePreload: { polyfill: false } },
})
