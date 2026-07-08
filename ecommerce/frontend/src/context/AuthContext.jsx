import { createContext, useState, useContext } from 'react';

// Create the context object
const AuthContext = createContext();

// AuthProvider wraps the whole app so any component can access user state
export const AuthProvider = ({ children }) => {
  // On first load, check if a user is saved in localStorage (persistent login)
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('shopease_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Called after a successful login or signup
  const login = (userData) => {
    localStorage.setItem('shopease_user', JSON.stringify(userData));
    setUser(userData);
  };

  // Called when the user clicks Logout
  const logout = () => {
    localStorage.removeItem('shopease_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook so components can access auth state easily
export const useAuth = () => useContext(AuthContext);
