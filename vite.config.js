import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'  // updated to match package.json

export default defineConfig({
  plugins: [react()],
  base: '/grocessery'
})
