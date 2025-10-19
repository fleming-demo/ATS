import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

// Helper function to get initial state from localStorage
const getInitialAuthState = () => {
  const authState = localStorage.getItem('authState');
  try {
    return authState ? JSON.parse(authState) : null;
  } catch (error) {
    console.error("Could not parse auth state from localStorage", error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(getInitialAuthState);

  useEffect(() => {
    if (authState) {
      localStorage.setItem('authState', JSON.stringify(authState));
    } else {
      localStorage.removeItem('authState');
    }
  }, [authState]);

  const login = (newAuthState) => {
    setAuthState(newAuthState);
  };

  const logout = () => {
    setAuthState(null);
  };

  // The user is authenticated if there is an authState object with a token
  const isAuthenticated = !!(authState && authState.token);

  return (
    <AuthContext.Provider value={{ authState, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
