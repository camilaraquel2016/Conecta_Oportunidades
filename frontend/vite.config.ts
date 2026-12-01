import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// O front chama "/api/..." e o Vite repassa para o back-end em localhost:3000.
// Assim o navegador acha que tudo vem do mesmo endereço e não há problema de CORS.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (caminho) => caminho.replace(/^\/api/, ''),
      },
    },
  },
})
