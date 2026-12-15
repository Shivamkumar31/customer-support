import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => JSON.parse(sessionStorage.getItem("session")));

  function signIn(data) {
    sessionStorage.setItem("session", JSON.stringify(data));
    setSession(data);
  }

  function signOut() {
    sessionStorage.removeItem("session");
    setSession(null);
  }

  const value = { user: session?.user, token: session?.token, signIn, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
