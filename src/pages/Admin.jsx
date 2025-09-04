import React from 'react'

export default function Admin() {
  return (
    <section className="container stack gap-md">
      <h1>Admin Area</h1>
      <p>Only users with the <code>admin</code> role can see this page.</p>
    </section>
  )
}
