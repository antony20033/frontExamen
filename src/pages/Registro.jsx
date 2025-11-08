import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Card from 'react-bootstrap/Card'
import Alert from 'react-bootstrap/Alert'
import { useParticipantes } from '../context/useParticipantes'

const Registro = () => {
  const navigate = useNavigate()
  const { addParticipante } = useParticipantes()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    twitter: '',
    enlace: '',
    ocupacion: '',
    avatar: '1'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await addParticipante(form)
      if (result.success) {
        navigate('/participantes')
      } else {
        setError(result.error || 'Error al registrar el participante')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-4">
      <Card>
        <Card.Header>
          <h1 className="mb-0">Registro de Participante</h1>
        </Card.Header>
        <Card.Body>
          {error && <Alert variant="danger">{error}</Alert>}
          
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nombre</Form.Label>
              <Form.Control
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
                placeholder="Ingresa tu nombre"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Apellidos</Form.Label>
              <Form.Control
                type="text"
                name="apellidos"
                value={form.apellidos}
                onChange={handleChange}
                required
                placeholder="Ingresa tus apellidos"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Twitter (opcional)</Form.Label>
              <Form.Control
                type="text"
                name="twitter"
                value={form.twitter}
                onChange={handleChange}
                placeholder="@usuario"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Enlace personal (opcional)</Form.Label>
              <Form.Control
                type="url"
                name="enlace"
                value={form.enlace}
                onChange={handleChange}
                placeholder="https://tu-sitio.com"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Ocupación</Form.Label>
              <Form.Control
                type="text"
                name="ocupacion"
                value={form.ocupacion}
                onChange={handleChange}
                required
                placeholder="Tu ocupación o rol"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Avatar</Form.Label>
              <Form.Select
                name="avatar"
                value={form.avatar}
                onChange={handleChange}
              >
                <option value="1">Avatar 1</option>
                <option value="2">Avatar 2</option>
                <option value="3">Avatar 3</option>
                <option value="4">Avatar 4</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button 
                type="submit" 
                variant="primary"
                disabled={loading}
              >
                {loading ? 'Registrando...' : 'Registrar'}
              </Button>
              <Link to="/participantes" className="btn btn-secondary">
                Cancelar
              </Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  )
}

export default Registro
