import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center vh-100">
      <div className="mb-4 text-center">
        <h1 className="mb-4">Bienvenido al Congreso de Tecnología</h1>
<img src="pwa-192x192.png" alt="Descripción" />
<img src="pwa-512x512.png" alt="Descripción" />

      </div>
      <Link to="/participantes" className="btn btn-primary btn-lg">Entrar</Link>
    </div>
  )
}

export default Home
