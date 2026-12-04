import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BAGVERSE React — project site under https://cuunon9x.github.io/bagverse/
// base MUST be '/bagverse/' (leading and trailing slash). base '/' is only
// correct for a user site (cuunon9x.github.io) or a custom domain.
export default defineConfig({
  plugins: [react()],
  base: '/bagverse/',
})
