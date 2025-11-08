import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Participantes from './pages/Participantes'
import Registro from './pages/Registro'
import Gafete from './pages/Gafete'

const RouterApp = () => {
	return (
		<BrowserRouter>
			{/* simple top nav for convenience */}
			<nav className="navbar navbar-light bg-light">
				<div className="container">
					<Link className="navbar-brand" to="/">Congreso</Link>
					<div>
						<Link className="me-2" to="/participantes">Participantes</Link>
						<Link className="me-2" to="/registro">Registro</Link>
					</div>
				</div>
			</nav>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/participantes" element={<Participantes />} />
				<Route path="/registro" element={<Registro />} />
				<Route path="/gafete/:id" element={<Gafete />} />
				<Route path="*" element={<div className="container py-4"><h2>Página no encontrada</h2></div>} />
			</Routes>
		</BrowserRouter>
	)
}

export default RouterApp
