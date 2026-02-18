import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authService } from "../services/authService";
import { tokenStorage } from "../services/tokenStorage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => tokenStorage.get());
  const [user, setUser] = useState(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    (async () => {
      const t = tokenStorage.get();
      if (!t) {
        setIsBootstrapping(false);
        return;
      }

      try {
        const profile = await authService.profile();
        setUser(profile);
      } catch {
        tokenStorage.clear();
        setToken(null);
        setUser(null);
      } finally {
        setIsBootstrapping(false);
      }
    })();
  }, []);

  async function login(email, password) {
    const res = await authService.login({ email, password });

    const jwt = res.token || res.access_token || res.jwt;
    if (!jwt) throw new Error("Login did not return a token.");

    tokenStorage.set(jwt);
    setToken(jwt);

    const profile = await authService.profile();
    setUser(profile);

    return profile;
  }

  async function register(payload) {
    await authService.register(payload);
    return login(payload.email, payload.password);
  }

  function logout() {
    tokenStorage.clear();
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      token,
      user,
      isAuthenticated: !!token && !!user,
      isBootstrapping,
      login,
      register,
      logout,
    }),
    [token, user, isBootstrapping]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
