import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("crimeUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("crimeUser"));
    if (!storedUser) {
      alert("⚠️ Please Sign Up first!");
      return false;
    }

    if (storedUser.email === email && storedUser.password === password) {
      setUser(storedUser);
      return true;
    } else {
      alert("❌ Invalid credentials");
      return false;
    }
  };

  const signup = (email, password) => {
    const newUser = { email, password };
    localStorage.setItem("crimeUser", JSON.stringify(newUser));
    alert("✅ Account Created! Please Login");
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
