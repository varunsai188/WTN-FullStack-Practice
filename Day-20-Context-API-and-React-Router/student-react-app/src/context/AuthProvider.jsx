
import { useState } from "react";
import AuthContext from "./AuthContext.js";

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    if (
      email === "admin@example.com" &&
      password === "admin123"
    ) {
      setUser({
        name: "Admin User",
        email: email,
        role: "Administrator",
      });

      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
