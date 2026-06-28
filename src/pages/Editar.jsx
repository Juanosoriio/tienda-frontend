import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../api'

// Lista fija de categorías disponibles en la tienda
const CATEGORIAS = [
  { id: 1, nombre: 'Cereales' },
  { id: 2, nombre: 'Lacteos' },
  { id: 3, nombre: 'Granos' },
  { id: 4, nombre: 'Limpieza' },
]

function Editar() {
  // Obtenemos el id del producto desde la URL (/editar/:id)
  const { id } = useParams()
  const navigate = useNavigate()

  // Estado del formulario con los datos actuales del producto
  const [form, setForm] = useState({
    idCategoria: 1,
    nombre: '',
    precio: '',
    stock: '',
    estado: true,
  })

  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  // Al cargar la página traemos los datos actuales del producto
  useEffect(() => {
    api.get(`/Producto/Obtener/${id}`)
      .then(res => {
        const p = res.data.response
        // Llenamos el formulario con los datos existentes del producto
        setForm({
          idCategoria: p.idCategoria || 1,
          nombre: p.nombre || '',
          precio: p.precio || '',
          stock: p.stock || '',
          estado: p.estado ?? true,
        })
        setCargando(false)
      })
      .catch(() => {
        setError('No se pudo cargar el producto.')
        setCargando(false)
      })
  }, [id])

  // Actualiza el campo correspondiente al escribir en el formulario
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  // Envía los cambios al backend
  const handleSubmit = async (e) => {
    e.preventDefault()
    setGuardando(true)
    setError('')
    try {
      await api.put(`/Producto/Editar/${id}`, {
        idCategoria: parseInt(form.idCategoria),
        nombre: form.nombre,
        precio: parseFloat(form.precio),
        stock: parseInt(form.stock),
        estado: form.estado,
      })
      // Si se guardó correctamente volvemos a la tienda
      navigate('/tienda')
    } catch {
      setError('Error al guardar los cambios. Intenta de nuevo.')
      setGuardando(false)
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

  if (cargando) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f4f0' }}>
      <p style={{ color: '#777', fontSize: '1.1rem' }}>Cargando producto...</p>
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: '#f0f4f0' }}>

      {/* Barra de navegación superior */}
      <nav style={{
        background: '#2e7d32',
        padding: '0 2rem',
        height: '64px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.8rem' }}>🛒</span>
          <span style={{ color: '#fff', fontSize: '1.3rem', fontWeight: '700' }}>
            La Tienda
          </span>
        </div>

        {/* Botón para volver sin guardar */}
        <button
          onClick={() => navigate('/tienda')}
          style={{
            padding: '8px 18px',
            background: 'transparent',
            color: '#fff',
            border: '2px solid #fff',
            borderRadius: '8px',
            fontWeight: '700',
            cursor: 'pointer',
            fontSize: '0.95rem'
          }}
        >
          ← Volver
        </button>
      </nav>

      {/* Formulario centrado */}
      <div style={{
        maxWidth: '500px',
        margin: '2rem auto',
        padding: '0 1rem'
      }}>
        <div style={{
          background: '#fff',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0,0,0,0.10)'
        }}>
          <h2 style={{
            color: '#2e7d32',
            marginBottom: '1.5rem',
            fontSize: '1.4rem',
            fontWeight: '700'
          }}>
            ✏️ Editar producto
          </h2>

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

            {/* Categoría */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Categoría</label>
              <select
                name="idCategoria"
                value={form.idCategoria}
                onChange={handleChange}
                style={inputStyle}
              >
                {CATEGORIAS.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                ))}
              </select>
            </div>

            {/* Nombre */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Nombre del producto</label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: Arroz blanco"
                required
                style={inputStyle}
              />
            </div>

            {/* Precio */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Precio ($)</label>
              <input
                type="number"
                name="precio"
                value={form.precio}
                onChange={handleChange}
                placeholder="Ej: 5000"
                required
                min="0"
                step="0.01"
                style={inputStyle}
              />
            </div>

            {/* Stock */}
            <div style={{ marginBottom: '1rem' }}>
              <label style={labelStyle}>Stock (unidades)</label>
              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={handleChange}
                placeholder="Ej: 20"
                required
                min="0"
                style={inputStyle}
              />
            </div>

            {/* Estado activo/inactivo */}
            <div style={{
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px',
              background: '#f9f9f9',
              borderRadius: '8px'
            }}>
              <input
                type="checkbox"
                name="estado"
                id="estado"
                checked={form.estado}
                onChange={handleChange}
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <label htmlFor="estado" style={{ fontWeight: '600', color: '#444', cursor: 'pointer' }}>
                Producto activo
              </label>
            </div>

            {/* Botones */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button
                type="submit"
                disabled={guardando}
                style={{
                  flex: 1,
                  padding: '13px',
                  background: guardando ? '#aaa' : '#2e7d32',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  cursor: guardando ? 'not-allowed' : 'pointer'
                }}
              >
                {guardando ? 'Guardando...' : '✓ Guardar cambios'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/tienda')}
                style={{
                  flex: 1,
                  padding: '13px',
                  background: '#f5f5f5',
                  color: '#555',
                  border: '1.5px solid #ccc',
                  borderRadius: '8px',
                  fontWeight: '700',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
              >
                Cancelar
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default Editar