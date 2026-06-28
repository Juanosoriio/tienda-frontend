import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api'

function Registrar() {
  const [form, setForm] = useState({
    tipoDoc: 'CC',
    nroDoc: '',
    nombre: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  // Actualiza el campo correspondiente del formulario al escribir
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setCargando(true)
    setError('')
    try {
      // Enviamos roles: [3] porque por defecto se registra como Cliente
      await api.post('/Auth/Registrar', { ...form, roles: [3] })
      navigate('/login')
    } catch {
      setError('Error al registrarse. Verifica los datos.')
    } finally {
      setCargando(false)
    }
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '8px',
    border: '1.5px solid #ccc',
    fontSize: '1rem',
    outline: 'none',
    marginTop: '4px'
  }

  const labelStyle = {
    display: 'block',
    fontWeight: '600',
    color: '#444',
    marginBottom: '2px'
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #1b5e20 0%, #4caf50 100%)'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '16px',
        padding: '2.5rem',
        width: '100%',
        maxWidth: '460px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.18)'
      }}>
        {/* Encabezado */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '3rem' }}>🛒</div>
          <h1 style={{ color: '#2e7d32', fontSize: '1.8rem', fontWeight: '700' }}>
            Crear cuenta
          </h1>
          <p style={{ color: '#777', fontSize: '0.95rem' }}>Completa los datos para registrarte</p>
        </div>

        {error && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '10px 14px',
            borderRadius: '8px',
            marginBottom: '1rem',
            fontSize: '0.9rem'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Tipo de documento */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Tipo de documento</label>
            <select
              name="tipoDoc"
              value={form.tipoDoc}
              onChange={handleChange}
              style={inputStyle}
            >
              <option value="CC">Cédula de Ciudadanía (CC)</option>
              <option value="TI">Tarjeta de Identidad (TI)</option>
              <option value="CE">Cédula Extranjería (CE)</option>
            </select>
          </div>

          {/* Número de documento */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Número de documento</label>
            <input
              type="text"
              name="nroDoc"
              value={form.nroDoc}
              onChange={handleChange}
              placeholder="123456789"
              required
              style={inputStyle}
            />
          </div>

          {/* Nombre */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Nombre completo</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Juan Pérez"
              required
              style={inputStyle}
            />
          </div>

          {/* Email */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              required
              style={inputStyle}
            />
          </div>

          {/* Contraseña */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Contraseña</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            style={{
              width: '100%',
              padding: '13px',
              background: cargando ? '#aaa' : '#2e7d32',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '700',
              cursor: cargando ? 'not-allowed' : 'pointer'
            }}
          >
            {cargando ? 'Registrando...' : 'Crear cuenta'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#666' }}>
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" style={{ color: '#2e7d32', fontWeight: '600', textDecoration: 'none' }}>
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Registrar