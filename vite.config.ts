import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base '/' because the site deploys to the root repo Aye-Chan-Aung.github.io
export default defineConfig({
  base: '/',
  plugins: [react()],
})
