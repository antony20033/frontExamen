import { Link, Outlet } from 'react-router-dom'

const LayoutPublico = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar común para todas las rutas */}
      <nav className="app-navbar navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom">
        <div className="container">
          <Link className="navbar-brand fw-bold text-primary" to="/">Congreso</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              <li className="nav-item">
                <Link className="nav-link" to="/participantes">Participantes</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/registro">Registro</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contenedor principal para el contenido de cada ruta */}
      <div className="container flex-grow-1 py-4">
        <Outlet />
      </div>
    </div>
  )
}

export default LayoutPublico