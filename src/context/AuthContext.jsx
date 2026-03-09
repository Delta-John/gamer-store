import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLogged, setIsLogged] = useState(false);

  // 🔁 restaura sessão ao recarregar
  useEffect(() => {
    const sessionLogin = sessionStorage.getItem("isLogged");
    if (sessionLogin === "true") {
      setIsLogged(true);
    }
  }, []);

  function login() {
    setIsLogged(true);
    sessionStorage.setItem("isLogged", "true");
  }

  function logout() {
    setIsLogged(false);
    sessionStorage.removeItem("isLogged");
  }

  return (
    <AuthContext.Provider value={{ isLogged, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
