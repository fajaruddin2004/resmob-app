import React, { createContext, useState, useContext, useEffect } from 'react';
import { getPolres, initDb } from '../utils/mockDb';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ensure DB is initialized
    initDb();

    // Check active session
    const savedSession = localStorage.getItem("sidac_session");
    if (savedSession) {
      try {
        const sessionData = JSON.parse(savedSession);
        setUser(sessionData);
      } catch (e) {
        console.error("Failed to restore session", e);
        localStorage.removeItem("sidac_session");
      }
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    initDb();
    const users = JSON.parse(localStorage.getItem("sidac_users"));
    const polresList = getPolres();

    const matchedUser = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    );

    if (!matchedUser) {
      return { success: false, message: "Username atau Password salah!" };
    }

    // Attach Polres details if user is associated with one
    let polresDetails = null;
    if (matchedUser.polres_id) {
      polresDetails = polresList.find((p) => p.id === matchedUser.polres_id);
    }

    const sessionUser = {
      id: matchedUser.id,
      username: matchedUser.username,
      role: matchedUser.role,
      polres_id: matchedUser.polres_id,
      nama_petugas: matchedUser.nama_petugas,
      polres: polresDetails
    };

    localStorage.setItem("sidac_session", JSON.stringify(sessionUser));
    setUser(sessionUser);
    return { success: true, user: sessionUser };
  };

  const logout = () => {
    localStorage.removeItem("sidac_session");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
