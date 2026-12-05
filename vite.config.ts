import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Dos entradas HTML: el portfolio y las propuestas comerciales
      // (/presupuestos/*), que llevan su propio título para los links compartidos.
      input: {
        main: 'index.html',
        presupuestos: 'presupuestos.html',
      },
    },
  },
})
