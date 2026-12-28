import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      'b7ce1d3d-b4b1-42c5-945d-07b0f7aaf90d--5173.northcentralus.adcproxy.io',
    ],
  },
})
