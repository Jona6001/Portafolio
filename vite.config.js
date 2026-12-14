import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base '/': las páginas de proyecto (/proyectos/<slug>) necesitan rutas absolutas a los assets.
// El build sale en dist/ (ignorado por git); Vercel lo genera en cada deploy.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
