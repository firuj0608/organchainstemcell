import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [apiOnline, setApiOnline] = useState(false)

  // Restore session on mount
  useEffect(() => {
    const token    = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      try {
        setUser(JSON.parse(userData))
        // Re-validate token with server
        authAPI.me()
          .then(res => { setUser(res.data); setApiOnline(true) })
          .catch(() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null) })
          .finally(() => setLoading(false))
      } catch {
        setLoading(false)
      }
    } else {
      // Still check if API is reachable
      fetch('/api/health').then(() => setApiOnline(true)).catch(() => setApiOnline(false)).finally(() => setLoading(false))
    }
  }, [])

  const login = useCallback(async (username, password) => {
    const res = await authAPI.login({ username, password })
    const { token, user: userData } = res.data
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(userData))
    setUser(userData)
    setApiOnline(true)
    return userData
  }, [])

  const logout = useCallback(async () => {
    try { await authAPI.logout() } catch {}
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, apiOnline, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
