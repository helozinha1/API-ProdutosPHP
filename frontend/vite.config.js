import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    // Proxy: redireciona chamadas /api do frontend para o servidor Laravel
    // Isso evita erros de CORS, pois o navegador acha que tudo vem do mesmo servidor
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // endereço do Laravel (php artisan serve)
        changeOrigin: true,              // necessário para domínios diferentes
      },
    },
  },
})
