import { createContext, useContext, useState, useMemo } from 'react';
import { loginUser, logoutUser } from '../services/authService';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'daraz_user';

export function AuthProvider({ children }) {
  // Initialize state from localStorage if available, else null
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (error) {
      console.error('Failed to parse auth user from localStorage:', error);
      return null;
    }
  });
  
  const isAuthenticated = Boolean(user);

  const login = async (account, password) => {
    const response = await loginUser(account, password);
    if (response.success && response.user) {
      setUser(response.user);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(response.user));
      } catch (error) {
        console.error('Failed to save auth user to localStorage:', error);
      }
      return response;
    }
    throw new Error(response.error || 'Login failed');
  };

  const logout = async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    login,
    logout,
  }), [user, isAuthenticated]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;

