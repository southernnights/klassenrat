import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relativer Basispfad, damit die Seite auch auf GitHub Pages (Unterordner) läuft.
export default defineConfig({
  plugins: [react()],
  base: './',
})
