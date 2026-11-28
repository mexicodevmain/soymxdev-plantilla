import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El build genera la carpeta dist/, que es la que se publica.
export default defineConfig({
  plugins: [react()],
})
