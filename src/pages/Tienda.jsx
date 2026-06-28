import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api'

// Lista fija de categorías para mostrar el nombre en las tarjetas
const CATEGORIAS = [
  { id: 1, nombre: 'Cereales' },
  { id: 2, nombre: 'Lacteos' },
  { id: 3, nombre: 'Granos' },
  { id: 4, nombre: 'Limpieza' },
]

function Tienda() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  // Cargamos la lista de productos al entrar a la página
  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = () => {
    setCargando(true)
    api.get('/Producto/Lista')
      .then(res => {
        setProductos(res.data.response)
        setCargando(false)
      })
      .catch(() => {
        setError('Error al cargar los productos.')
        setCargando(false)
      })
  }

  // Elimina un producto por su id y recarga la lista
  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return
    try {
      await api.delete(`/Producto/Eliminar/${id}`)
      cargarProductos()
    } catch {
      alert('Error al eliminar el producto.')
    }
  }

  // Cierra sesión borrando el token y redirige al login
  const handleCerrarSesion = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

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

        <div style={{ display: 'flex', gap: '12px' }}>
          {/* Botón para ir a agregar producto */}
          <button
            onClick={() => navigate('/agregar')}
            style={{
              padding: '8px 18px',
              background: '#fff',
              color: '#2e7d32',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '700',
              cursor: 'pointer',
              fontSize: '0.95rem'
            }}
          >
            + Agregar producto
          </button>

          {/* Botón cerrar sesión */}
          <button
            onClick={handleCerrarSesion}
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
            Cerrar sesión
          </button>
        </div>
      </nav>

      {/* Contenido principal */}
      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ color: '#2e7d32', marginBottom: '1.5rem', fontSize: '1.5rem' }}>
          Catálogo de Productos
        </h2>

        {/* Estado de carga */}
        {cargando && (
          <p style={{ textAlign: 'center', color: '#777', fontSize: '1.1rem' }}>
            Cargando productos...
          </p>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '12px',
            borderRadius: '8px',
            marginBottom: '1rem'
          }}>
            {error}
          </div>
        )}

        {/* Cuadrícula de productos */}
        {!cargando && !error && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1.5rem'
          }}>
            {productos.map(producto => (
              <div key={producto.idProducto} style={{
                background: '#fff',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
                overflow: 'hidden',
                transition: 'transform 0.2s',
                display: 'flex',
                flexDirection: 'column'
              }}>
                {/* Encabezado de la tarjeta con color según categoría */}
                <div style={{
                  background: '#2e7d32',
                  padding: '1rem',
                  textAlign: 'center'
                }}>
                  <span style={{ fontSize: '2.5rem' }}>
                    {producto.categoriaNombre === 'Cereales' ? '🌾' :
                     producto.categoriaNombre === 'Lacteos' ? '🥛' :
                     producto.categoriaNombre === 'Granos' ? '🫘' :
                     producto.categoriaNombre === 'Limpieza' ? '🧹' : '📦'}
                  </span>
                </div>

                {/* Información del producto */}
                <div style={{ padding: '1rem', flex: 1 }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: '#222',
                    marginBottom: '6px'
                  }}>
                    {producto.nombre}
                  </h3>

                  <p style={{ color: '#777', fontSize: '0.85rem', marginBottom: '8px' }}>
                    {producto.categoriaNombre}
                  </p>

                  <p style={{
                    color: '#2e7d32',
                    fontWeight: '700',
                    fontSize: '1.2rem',
                    marginBottom: '6px'
                  }}>
                    ${producto.precio?.toLocaleString('es-CO')}
                  </p>

                  <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: '6px' }}>
                    Stock: <strong>{producto.stock}</strong>
                  </p>

                  {/* Badge de estado activo/inactivo */}
                  <span style={{
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    background: producto.estado ? '#e8f5e9' : '#ffebee',
                    color: producto.estado ? '#2e7d32' : '#c62828'
                  }}>
                    {producto.estado ? '✓ Activo' : '✗ Inactivo'}
                  </span>
                </div>

                {/* Botones de acción */}
                <div style={{
                  display: 'flex',
                  borderTop: '1px solid #f0f0f0',
                  padding: '0.75rem 1rem',
                  gap: '8px'
                }}>
                  <button
                    onClick={() => navigate(`/editar/${producto.idProducto}`)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      background: '#e8f5e9',
                      color: '#2e7d32',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    ✏️ Editar
                  </button>

                  <button
                    onClick={() => handleEliminar(producto.idProducto)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      background: '#ffebee',
                      color: '#c62828',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mensaje si no hay productos */}
        {!cargando && productos.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#777' }}>
            <p style={{ fontSize: '3rem' }}>📦</p>
            <p style={{ fontSize: '1.1rem' }}>No hay productos disponibles.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Tienda