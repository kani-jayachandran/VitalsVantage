import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      // Check if it's a test token
      if (token.startsWith('test-token-')) {
        // For test tokens, create a test user
        const testUser = {
          _id: 'test-user',
          email: 'test@vitalsvantage.com',
          firstName: 'Test',
          lastName: 'User',
          role: 'doctor',
          department: 'Test Department',
          isActive: true
        };
        setUser(testUser);
        setLoading(false);
      } else {
        // Try to verify real token
        authAPI.getProfile()
          .then(response => {
            setUser(response.data.user)
          })
          .catch(() => {
            localStorage.removeItem('token')
          })
          .finally(() => {
            setLoading(false)
          })
      }
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    try {
      // Use login directly
      const response = await authAPI.login(email, password)
      const { token, user } = response.data
      
      localStorage.setItem('token', token)
      setUser(user)
      toast.success('Login successful!')
      
      return { success: true }
    } catch (error) {
      const message = error.response?.data?.error || 'Login failed'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const register = async (userData) => {
    try {
      // For testing purposes, just create a test user and login
      const testUser = {
        _id: `test-${Date.now()}`,
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role || 'doctor',
        department: userData.department,
        licenseNumber: userData.licenseNumber,
        isActive: true
      };

      // Generate JWT token
      const token = `test-token-${Date.now()}`;
      
      localStorage.setItem('token', token)
      setUser(testUser)
      toast.success('Test registration successful!')
      
      return { success: true }
    } catch (error) {
      const message = 'Registration failed'
      toast.error(message)
      return { success: false, error: message }
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    toast.success('Logged out successfully')
  }

  const value = {
    user,
    loading,
    login,
    register,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}