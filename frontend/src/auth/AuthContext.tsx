import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

interface AuthData {
  token: string;
  role: string;
  username: string;
}

interface AuthContextType {
  auth: AuthData | null;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [auth, setAuth] = useState<AuthData | null>(null);

  // ✅ Load auth from localStorage on refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decoded: any = jwtDecode(token);
    setAuth({
      token,
      role: decoded.role,
      username: decoded.sub,
    });
  }, []);

  const login = (token: string) => {
    const decoded: any = jwtDecode(token);

    localStorage.setItem("token", token);
    setAuth({
      token,
      role: decoded.role,
      username: decoded.sub,
    });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuth(null);
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
