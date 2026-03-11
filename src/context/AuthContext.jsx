import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AuthContext = createContext(null)

const SESSION_DURATION = 5 * 60 * 1000 // 5 minutes in ms
const STORAGE_KEY = 'shopvault_users'
const SESSION_KEY = 'shopvault_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [sessionExpiry, setSessionExpiry] = useState(null)
  const [loading, setLoading] = useState(true)

  const logout = useCallback(() => {
    setUser(null)
    setSessionExpiry(null)
    localStorage.removeItem(SESSION_KEY)
  }, [])

  // Load session on mount
  useEffect(() => {
    const saved = localStorage.getItem(SESSION_KEY)
    if (saved) {
      try {
        const { user: savedUser, expiry } = JSON.parse(saved)
        if (Date.now() < expiry) {
          setUser(savedUser)
          setSessionExpiry(expiry)
        } else {
          localStorage.removeItem(SESSION_KEY)
        }
      } catch {
        localStorage.removeItem(SESSION_KEY)
      }
    }
    setLoading(false)
  }, [])

  // Auto-expire session
  useEffect(() => {
    if (!sessionExpiry) return
    const remaining = sessionExpiry - Date.now()
    if (remaining <= 0) { logout(); return }
    const timer = setTimeout(logout, remaining)
    return () => clearTimeout(timer)
  }, [sessionExpiry, logout])

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  }

  const register = ({ name, email, password }) => {
    const users = getUsers()
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'An account with this email already exists.' }
    }
    const newUser = { id: Date.now().toString(), name, email, password, createdAt: new Date().toISOString() }
    users.push(newUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    return { success: true }
  }

  const login = ({ email, password }) => {
    const users = getUsers()
    const found = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) return { success: false, error: 'Invalid email or password.' }

    const expiry = Date.now() + SESSION_DURATION
    const sessionUser = { id: found.id, name: found.name, email: found.email }
    setUser(sessionUser)
    setSessionExpiry(expiry)
    localStorage.setItem(SESSION_KEY, JSON.stringify({ user: sessionUser, expiry }))
    return { success: true }
  }

  const updateProfile = ({ name, email, password }) => {
    const users = getUsers()
    const idx = users.findIndex(u => u.id === user.id)
    if (idx === -1) return { success: false, error: 'User not found.' }

    // Check email conflict
    const emailConflict = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.id !== user.id)
    if (emailConflict) return { success: false, error: 'Email already in use by another account.' }

    users[idx] = { ...users[idx], name, email, ...(password ? { password } : {}) }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))

    const updatedUser = { id: user.id, name, email }
    setUser(updatedUser)
    // Update session
    const expiry = sessionExpiry
    localStorage.setItem(SESSION_KEY, JSON.stringify({ user: updatedUser, expiry }))
    return { success: true }
  }

  const getRemainingTime = () => {
    if (!sessionExpiry) return 0
    return Math.max(0, sessionExpiry - Date.now())
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, getRemainingTime, sessionExpiry }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
