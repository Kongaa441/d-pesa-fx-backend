import React, { createContext, useState, useEffect } from "react";
import { saveToken, getToken, deleteToken } from "../utils/storage";

interface AuthContextType {
  token: string | null;
  login: (token: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType>({
  token: null,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: any) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    loadToken();
  }, []);

  async function loadToken() {
    const stored = await getToken();

    if (stored) {
      setToken(stored);
    }
  }

  async function login(newToken: string) {
    await saveToken(newToken);
    setToken(newToken);
  }

  async function logout() {
    await deleteToken();
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}





