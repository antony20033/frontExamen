import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './pages/index'

import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { registerSW } from 'virtual:pwa-register'

// Activa el service worker
registerSW({
  onNeedRefresh() {
    console.log("Nueva versión disponible. Recarga para actualizar.");
  },
  onOfflineReady() {
    console.log("La aplicación ya está lista para usarse offline.");
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
