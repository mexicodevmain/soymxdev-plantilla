import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    sveltekit({
      // Genera un sitio estático en build/. soymxdev no corre Node.
      adapter: adapter(),
    }),
  ],
})
