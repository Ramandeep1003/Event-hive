import { createContext, useContext, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/axios";

// Context lets any component read the logged-in user without passing props down.
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Initialise from localStorage so a page refresh keeps you logged in.
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem("token");
    return t ? jwtDecode(t) : null; // decode id + role out of the JWT
  });

  const login = async (email, password) => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
    setUser(jwtDecode(res.data.token));
  };

  const register = async (data) => {
    const res = await api.post("/auth/register", data);
    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
    setUser(jwtDecode(res.data.token));
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook so components do: const { user, login } = useAuth();
export const useAuth = () => useContext(AuthContext);