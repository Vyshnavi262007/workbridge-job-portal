import { createContext, useContext, useState } from 'react'
import { sampleUsers } from '../data/sampleUsers'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wb-user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (userData) => {
    const u = { ...userData, id: userData.id || Date.now().toString() }
    setUser(u)
    localStorage.setItem('wb-user', JSON.stringify(u))
  }

  const loginAsDemo = (role) => {
    const demoUser = role === 'employer'
      ? sampleUsers.find(u => u.role === 'employer')
      : role === 'admin'
        ? sampleUsers.find(u => u.role === 'admin')
        : sampleUsers.find(u => u.role === 'seeker')
    login(demoUser)
  }

  const signup = (userData) => {
    login({ ...userData, createdAt: new Date().toISOString() })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('wb-user')
  }

  const updateProfile = (updates) => {
    const updated = { ...user, ...updates }
    setUser(updated)
    localStorage.setItem('wb-user', JSON.stringify(updated))
  }

  return (
    <AuthContext.Provider value={{ user, login, loginAsDemo, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
