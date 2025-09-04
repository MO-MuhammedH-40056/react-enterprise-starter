import React, { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('demo_user')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  const login = (userObj) => {
    setUser(userObj)
    try {
      localStorage.setItem('demo_user', JSON.stringify(userObj))
    } catch {}
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem('demo_user')
    } catch {}
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
