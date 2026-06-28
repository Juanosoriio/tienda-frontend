import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Registrar from './pages/Registrar'
import Tienda from './pages/Tienda'
import Agregar from './pages/Agregar'
import Editar from './pages/Editar'
import RutaPrivada from './components/RutaPrivada'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registrar" element={<Registrar />} />

        {/* Rutas privadas - redirigen a login si no hay token */}
        <Route path="/tienda" element={
          <RutaPrivada><Tienda /></RutaPrivada>
        } />
        <Route path="/agregar" element={
          <RutaPrivada><Agregar /></RutaPrivada>
        } />
        <Route path="/editar/:id" element={
          <RutaPrivada><Editar /></RutaPrivada>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App