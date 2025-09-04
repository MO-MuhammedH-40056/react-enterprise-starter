import React from 'react'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <small>&copy; {new Date().getFullYear()} React Enterprise Starter</small>
      </div>
    </footer>
  )
}
