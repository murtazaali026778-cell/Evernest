import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  server:{
    proxy:{
      '/api':{
        changeOrigin:true,
        target:"https://prolific-darkseagreen-owl-25.hostingersite.com/"
      }
    }
  },
  plugins: [react(),tailwindcss()],
})
