import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('scraperUser')
    return stored ? JSON.parse(stored) : null
  })
  const [token, setToken] = useState(() => {
    return localStorage.getItem('scraperToken') || ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('scraperToken', token || '')
  }, [token])

  useEffect(() => {
    localStorage.setItem('scraperUser', user ? JSON.stringify(user) : '')
  }, [user])

  const authFetch = async (path, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    }
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers,
    })
    return response
  }

  const login = async ({ username, password }) => {
    setLoading(true)
    const response = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await response.json()
    setLoading(false)

    if (!response.ok) {
      throw new Error(data.message || 'Login failed')
    }

    setToken(data.token)
    setUser(data.user)
  }

  const register = async ({ username, password }) => {
    setLoading(true)
    const response = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
    const data = await response.json()
    setLoading(false)

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed')
    }

    setToken(data.token)
    setUser(data.user)
  }

  const logout = () => {
    setToken('')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{ user, token, loading, login, register, logout, authFetch }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
