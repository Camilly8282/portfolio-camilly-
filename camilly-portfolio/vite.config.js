import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' permite publicar tanto na Vercel (raiz do domínio)
// quanto no GitHub Pages (https://usuario.github.io/repositorio/).
export default defineConfig({
  plugins: [react()],
  base: './',
})
