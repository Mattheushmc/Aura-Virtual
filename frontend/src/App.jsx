import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import EventDetails from './pages/EventDetails'
import CreateEvent from './pages/CreateEvent'
import MyEvents from './pages/MyEvents'
import Dashboard from './pages/Dashboard'
import AdminEvents from './pages/AdminEvents'
import GoogleCallback from './pages/GoogleCallback'
import Footer from './components/Footer'


const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth()
  
  if (!user) {
    return <Navigate to="/login" />
  }
  
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />
  }
  
  return children
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/auth/google" element={<GoogleCallback />} />
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
          
          <Route path="/create-event" element={
            <ProtectedRoute roles={['admin', 'organizador']}>
              <CreateEvent />
            </ProtectedRoute>
          } />
          
          <Route path="/my-events" element={
            <ProtectedRoute roles={['admin', 'organizador']}>
              <MyEvents />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute roles={['admin']}>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="/admin/events" element={
            <ProtectedRoute roles={['admin']}>
              <AdminEvents />
            </ProtectedRoute>
          } />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  )
}

export default App