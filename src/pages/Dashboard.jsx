import React from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  return (
    <section className="container stack gap-md">
      <h1>Dashboard</h1>
      <p>You are logged in as <strong>{user?.name}</strong>.</p>
      <p>Your roles: <code>{user?.roles.join(', ')}</code></p>
    </section>
  )
}
