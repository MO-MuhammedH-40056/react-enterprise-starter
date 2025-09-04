import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container stack gap-md">
      <h1>404 - Not Found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link className="btn" to="/">Go Home</Link>
    </section>
  )
}
