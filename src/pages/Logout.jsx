import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Logout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    logout()
  }, [logout])

  return (
    <section className="container stack gap-md">
      <h1>Logged out</h1>
      <p>You have been logged out. Head back to the home page or login again.</p>
      <div className="stack gap-sm">
        <button className="btn" onClick={() => navigate('/')}>Go Home</button>
        <button className="btn btn-secondary" onClick={() => navigate('/login')}>Login</button>
      </div>
    </section>
  )
}
