import React, { useState } from "react"
import { NavLink } from "react-router-dom"
import { FaReact, FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa"
import { useAuth } from "../context/AuthContext.jsx"
import { useTheme } from "../context/ThemeContext.jsx"
import "../styles/header.css"

export default function Header() {
  const { user } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  const linkClass = ({ isActive }) => (isActive ? "active" : "")

  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand" onClick={closeMenu}>
          <FaReact className="brand-icon" />
          <span>Enterprise Starter</span>
        </NavLink>

        {/* Hamburger button */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Overlay (only when menu is open) */}
        {menuOpen && <div className="menu-overlay" onClick={closeMenu}></div>}

        {/* Navigation */}
        <nav className={`header-nav ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu} className={linkClass}>Home</NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={linkClass}>Contact</NavLink>
          <NavLink to="/register" onClick={closeMenu} className={linkClass}>Register</NavLink>

          {user ? (
            <>
              <NavLink to="/dashboard" onClick={closeMenu} className={linkClass}>Dashboard</NavLink>
              {user.roles.includes("admin") && (
                <NavLink to="/admin" onClick={closeMenu} className={linkClass}>Admin</NavLink>
              )}
              <NavLink to="/logout" onClick={closeMenu} className={linkClass}>Logout</NavLink>
            </>
          ) : (
            <NavLink to="/login" onClick={closeMenu} className={linkClass}>Login</NavLink>
          )}

          <button
            onClick={() => { toggleTheme(); closeMenu() }}
            className="btn theme-toggle"
            title="Toggle theme"
          >
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
        </nav>
      </div>
    </header>
  )
}
