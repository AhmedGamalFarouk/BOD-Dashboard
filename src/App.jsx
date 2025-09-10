import React from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import { AuthProvider, ProtectedRoute } from './contexts/AuthContext'
import Dashboard from './components/Dashboard'
import LoginPage from './components/pages/LoginPage'

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AuthProvider>
        <ProtectedRoute fallback={<LoginPage />}>
          <Dashboard />
        </ProtectedRoute>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
