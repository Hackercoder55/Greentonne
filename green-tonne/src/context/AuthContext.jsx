import React from 'react'; // The comma was removed from this line
import { createContext, useState, useEffect } from 'react';

// Create the context
export const AuthContext = createContext();

// Create the provider component that will wrap our app
export const AuthProvider = ({ children }) => {
  // The 'user' state will hold the logged-in user's info, or null if they are a guest.
  // Example user object: { name: 'Santosh', role: 'buyer' }
  const [user, setUser] = useState(null);

  // This effect will run when the app starts to check if a user session was saved from last time.
  useEffect(() => {
    const storedUser = localStorage.getItem('greenTonneUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // --- Login Function ---
  // This function will be called from our Login page.
  const login = (userData) => {
    localStorage.setItem('greenTonneUser', JSON.stringify(userData));
    setUser(userData);
  };

  // --- Logout Function ---
  // This function will be called from our Navbar.
  const logout = () => {
    localStorage.removeItem('greenTonneUser');
    setUser(null);
  };

  // The 'value' object makes the user state, login, and logout functions available to any component in our app.
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

