import { Navigate } from 'react-router-dom'

// Este componente verifica si hay un token guardado
// Si no hay token, redirige al login automáticamente
function RutaPrivada({ children }) {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default RutaPrivada