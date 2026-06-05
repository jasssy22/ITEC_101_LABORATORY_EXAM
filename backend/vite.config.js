import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/backend': {
        // Point to your live Railway backend so you don't need XAMPP locally!
        // To test PHP changes locally later, uncomment the localhost line instead.
        target: 'https://buyandsellcar-production.up.railway.app',
        // target: 'http://localhost:8000', 
        changeOrigin: true,
      }
    }
  }
})