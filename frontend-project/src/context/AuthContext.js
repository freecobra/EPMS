import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Set base URL once
axios.defaults.baseURL = "http://localhost:7000/api";
axios.defaults.withCredentials = true;

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    axios.get("/auth/me")
      .then(res => {
        if (res.data.user) {
          setUser(res.data.user);
        }
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (username, password) => {
    try {
      const res = await axios.post("/auth/login", { username, password });
      setUser(res.data.user);
      return res.data;
    } catch (err) {
      throw err;
    }
  };

  const logout = async () => {
    await axios.post("/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);