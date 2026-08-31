import { createContext, useContext, useState, useMemo } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // user is initialized to null, representing unauthenticated state.
  const [user, setUser] = useState(null);
  // const [user, setUser] = useState({ id: 1, name: "Test User" });
  
  const isAuthenticated = Boolean(user);

  const value = useMemo(() => ({
    user,
    isAuthenticated,
    login: async () => {
      console.warn('Authentication is not yet implemented.');
    },
    logout: async () => {
      setUser(null);
    },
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

