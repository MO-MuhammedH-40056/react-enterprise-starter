import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Nav from '../components/Nav.jsx'
import '../styles/layout.css'

export default function AppLayout() {
  return (
    <div className="app-shell">
      <Header />
      <div className="content-with-nav">
        <Nav />
        <main className="main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  )
}
