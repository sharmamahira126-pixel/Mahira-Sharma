import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' lets the built site work from any folder or GitHub Pages sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
})
