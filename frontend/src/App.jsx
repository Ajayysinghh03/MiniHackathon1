import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { getToken, getUser } from './api'
import Login from './pages/Login.jsx'
import Register from './pages/Register'
import StudentPage from './pages/StudentPage'
import AdminPage from './pages/AdminPage'
import StaffPage from './pages/StaffPage'

function Protected({ role, children }) {
  const user = getUser()
  if (!getToken() || !user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={`/${user.role.toLowerCase()}`} replace />
  return children(user)
}

function Home() {
  const user = getUser()
  if (!getToken() || !user) return <Navigate to="/login" replace />
  return <Navigate to={`/${user.role.toLowerCase()}`} replace />
}

export default function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
              path="/student"
              element={<Protected role="STUDENT">{(u) => <StudentPage user={u} />}</Protected>}
          />
          <Route
              path="/admin"
              element={<Protected role="ADMIN">{(u) => <AdminPage user={u} />}</Protected>}
          />
          <Route
              path="/staff"
              element={<Protected role="STAFF">{(u) => <StaffPage user={u} />}</Protected>}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
  )
}
