import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // SW se actualiza solo
      manifest: {
        name: "Congreso App",
        short_name: "Congreso",
        description: "Aplicación del congreso en versión PWA",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/pwa-192x192.png",
            sizes: "369x136",
            type: "image/png"
          },
          {
            src: "/pwa-512x512.png",
            sizes: "255x255",
            type: "image/png"
          },
          {
            src: "/pwa-512x512.png",
            sizes: "255x255",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      }
    })
  ]
})
