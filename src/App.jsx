import { Routes, Route, Navigate } from 'react-router-dom'
import { AdminLayout } from '@templates'
import { Dashboard, Users, Services, Login } from '@pages'

function App() {
  // Simulamos autenticación - en producción esto vendría de un contexto o store
  const isAuthenticated = true

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="services" element={<Services />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App