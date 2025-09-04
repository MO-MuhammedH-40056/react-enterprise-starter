import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Permissions() {
  const { user } = useAuth()
  const location = useLocation()
  const required = location.state?.required || []

  return (
    <section className="container stack gap-md">
      <h1>Permission Required</h1>
      <p>
        Sorry {user?.name || 'guest'}, you don't have permission to view that page.
      </p>
      {required.length > 0 && (
        <p>Required roles: <code>{required.join(', ')}</code></p>
      )}
      <p>
        If you think this is a mistake, contact an administrator or try logging in as a different user.
      </p>
      <div className="stack gap-sm">
        <Link className="btn" to="/dashboard">Go to Dashboard</Link>
        <Link className="btn btn-secondary" to="/login">Login as Admin</Link>
      </div>
    </section>
  )
}
