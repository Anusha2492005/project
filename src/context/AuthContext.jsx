import React, { createContext, useContext, useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('currentUser')
    if (user) {
      setCurrentUser(JSON.parse(user))
    }
  }, [])

  const login = (email, password, role) => {
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
      const user = { email, role }
      setCurrentUser(user)
      localStorage.setItem('currentUser', JSON.stringify(user))
      
      if (role === 'student') {
        navigate('/student-dashboard')
      } else {
        navigate('/faculty-dashboard')
      }
      return true
    }
    return false
  }

  const signup = (userData) => {
    // Store user data (in real app, this would be sent to server)
    localStorage.setItem('userData_' + userData.email, JSON.stringify(userData))
    return true
  }

  const logout = () => {
    localStorage.removeItem('currentUser')
    setCurrentUser(null)
    navigate('/')
  }

  const value = {
    currentUser,
    login,
    signup,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
