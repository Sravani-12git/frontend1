import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/   
port: 80162

export default defineConfig({
  plugins: [react()],
})
