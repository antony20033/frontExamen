import React, { useEffect, useState } from "react"
import Card from 'react-bootstrap/Card'
import ListGroup from 'react-bootstrap/ListGroup'
import Spinner from 'react-bootstrap/Spinner'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'
import { Link } from 'react-router-dom'
import { useParticipantes } from '../context/useParticipantes'
import { useSearchParams } from 'react-router-dom'

//AVATARS
const AVATAR_SVGS = [
        `data:image/svg+xml;utf8,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
                <rect width='100%' height='100%' fill='%2300a8cc' rx='120' />
                <text x='50%' y='54%' font-size='72' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'>A</text>
            </svg>
        `)}`,
        `data:image/svg+xml;utf8,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
                <rect width='100%' height='100%' fill='%23146bca' rx='120' />
                <text x='50%' y='54%' font-size='72' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'>B</text>
            </svg>
        `)}`,
        `data:image/svg+xml;utf8,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
                <rect width='100%' height='100%' fill='%23ff8a00' rx='120' />
                <text x='50%' y='54%' font-size='72' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'>C</text>
            </svg>
        `)}`,
        `data:image/svg+xml;utf8,${encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>
                <rect width='100%' height='100%' fill='%2317a673' rx='120' />
                <text x='50%' y='54%' font-size='72' text-anchor='middle' fill='white' font-family='Arial' font-weight='700'>D</text>
            </svg>
        `)}`,
]

const Participantes = () => {
    const { participantes, loading, error, fetchParticipantes } = useParticipantes()
    const [searchParams, setSearchParams] = useSearchParams()
    // backend expects `q` as query param, we'll mirror that in the frontend URL
    const searchQuery = searchParams.get('q') || ''
    const [q, setQ] = useState(searchQuery)

    // Cargar participantes cuando cambie el query 'search'
    useEffect(() => {
        fetchParticipantes(searchQuery)
    }, [fetchParticipantes, searchQuery])

        // Pre-cargar los avatares (desde la constante `AVATAR_SVGS`) para evitar parpadeos
        useEffect(() => {
                AVATAR_SVGS.forEach(src => {
                        const img = new Image()
                        img.src = src
                })
        }, [])

        const getAvatarSrc = (avatarId) => {
                const id = parseInt(avatarId, 10)
                if (!id || id < 1) return AVATAR_SVGS[0]
                return AVATAR_SVGS[(id - 1) % AVATAR_SVGS.length]
        }

    // Función para recargar manualmente
    const handleReload = () => {
        fetchParticipantes(searchQuery)
    }

    const handleSearchSubmit = (e) => {
        e.preventDefault()
        if (q) setSearchParams({ q: q })
        else setSearchParams({})
    }

    if (loading) {
        return (
            <div className="container py-4 text-center">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </Spinner>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container py-4">
                <Alert variant="danger">
                    Error al cargar los participantes: {error}
                </Alert>
            </div>
        )
    }

    return(
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h1>Asistentes registrados</h1>
                <div className="d-flex gap-2 align-items-center">
                    <Form className="d-flex" onSubmit={handleSearchSubmit}>
                        <InputGroup>
                            <Form.Control
                                placeholder="Buscar por nombre"
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                            />
                            <Button variant="outline-secondary" type="submit">Buscar</Button>
                        </InputGroup>
                    </Form>
                    <Button variant="outline-primary" onClick={handleReload}>
                        Actualizar lista
                    </Button>
                </div>
            </div>

            <Card className="mt-3">
                <Card.Body>
                    <ListGroup variant="flush">
                        {participantes.map(p => (
                            <ListGroup.Item key={p.id} className="d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center">
                                    <img
                                        src={getAvatarSrc(p.avatar)}
                                        alt={`avatar-${p.id}`}
                                        className="rounded-circle me-3"
                                        style={{ width: 48, height: 48, objectFit: 'cover' }}
                                    />
                                    <span>{p.nombre}</span>
                                </div>
                                <Link to={`/gafete/${p.id}`} className="btn btn-sm btn-primary">Ver gafete</Link>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </Card.Body>
            </Card>
        </div>
    )
}
export default Participantes