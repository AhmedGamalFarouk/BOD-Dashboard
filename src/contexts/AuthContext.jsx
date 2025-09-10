import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  login: () => null,
  logout: () => null,
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing auth data on mount
  useEffect(() => {
    const checkAuthState = () => {
      try {
        const storedToken = localStorage.getItem('bod-auth-token');
        const storedUser = localStorage.getItem('bod-user');
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error checking auth state:', error);
        // Clear invalid data
        localStorage.removeItem('bod-auth-token');
        localStorage.removeItem('bod-user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthState();
  }, []);

  const login = (userData, authToken) => {
    try {
      setUser(userData);
      setToken(authToken);
      localStorage.setItem('bod-auth-token', authToken);
      localStorage.setItem('bod-user', JSON.stringify(userData));
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('bod-auth-token');
    localStorage.removeItem('bod-user');
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Auth utilities
export const getAuthHeaders = () => {
  const token = localStorage.getItem('bod-auth-token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const isTokenExpired = (token) => {
  if (!token) return true;
  
  try {
    // For mock JWT, we'll just check if it exists and is not too old
    const tokenData = token.split('-');
    const timestamp = parseInt(tokenData[tokenData.length - 1]);
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
    
    return (now - timestamp) > oneDay;
  } catch (error) {
    return true;
  }
};

// Protected Route wrapper component
export const ProtectedRoute = ({ children, fallback = null }) => {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return fallback;
  }
  
  return children;
};

export default AuthContext;