import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="stack gap-md container">
      <h1>Welcome 👋</h1>
      <p>
        This is a beginner-friendly React app scaffold with routing, layouts, pure CSS styling,
        and a simple role-based auth example.
      </p>
      <div className="stack gap-sm">
        <Link className="btn" to="/login">Login to continue</Link>
      </div>
      <details>
        <summary>What’s inside?</summary>
        <ul>
          <li>Public and App layouts (header, footer, responsive nav)</li>
          <li>React Router v6 with protected routes</li>
          <li>Role-based access (user/admin)</li>
          <li>Permissions page when access is denied</li>
          <li>Logout page</li>
        </ul>
      </details>
    </section>
  )
}
