import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaTachometerAlt, FaUserShield, FaSignOutAlt } from 'react-icons/fa'
import '../styles/layout.css'

export default function Nav() {
  return (
    <aside className="side-nav" aria-label="Primary">
      <ul>
        <li>
          <NavLink 
            to="/dashboard" 
            end={false}   // stays active on subroutes
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <FaTachometerAlt aria-hidden="true" /> <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin" 
            end={false}   // stays active on subroutes
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <FaUserShield aria-hidden="true" /> <span>Admin</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/logout" 
            end       // exact match only
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <FaSignOutAlt aria-hidden="true" /> <span>Logout</span>
          </NavLink>
        </li>
      </ul>
    </aside>
  )
}
