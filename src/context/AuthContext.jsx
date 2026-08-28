import { createContext, useContext, useMemo, useState } from "react";
import { sessionStorageService } from "../utils/storage";

const AuthContext = createContext(null);

const buildDisplayName = (email) => {
  const localPart = email.split("@")[0].replace(/[._-]+/g, " ");
  return localPart
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() =>
    sessionStorageService.getSession(),
  );

  const login = ({ email }) => {
    // Simulación académica frontend. No representa autenticación segura.
    const normalizedEmail = email.trim().toLowerCase();
    const role =
      normalizedEmail === "admin@mirrorlearning.demo" ? "admin" : "user";
    const nextSession = {
      email: normalizedEmail,
      name: role === "admin" ? "Administración" : buildDisplayName(email),
      role,
    };

    sessionStorageService.setSession(nextSession);
    setSession(nextSession);
    return nextSession;
  };

  const logout = () => {
    sessionStorageService.clearSession();
    setSession(null);
  };

  const value = useMemo(
    () => ({
      session,
      role: session?.role ?? "guest",
      isAuthenticated: Boolean(session),
      isAdmin: session?.role === "admin",
      login,
      logout,
    }),
    [session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }
  return context;
};
