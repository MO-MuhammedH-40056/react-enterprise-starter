import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import '../styles/forms.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const handleLogin = (role) => {
    if (role === 'admin') {
      login({ name: 'Ada Admin', roles: ['admin', 'user'] })
    } else {
      login({ name: 'Uma User', roles: ['user'] })
    }
    navigate(from, { replace: true })
  }

  return (
    <section className="container form-card">
      <h1>Login</h1>
      <p>Choose a quick demo login:</p>
      <div className="actions">
        <button className="btn" onClick={() => handleLogin('user')}>Login as User</button>
        <button className="btn btn-secondary" onClick={() => handleLogin('admin')}>Login as Admin</button>
      </div>
    </section>
  )
}
