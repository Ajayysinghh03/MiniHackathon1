
import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
} from "react";

import {
  loginUser,
  isValidRole,
} from "../services/authService";

import {
  setAccessToken,
  clearAccessToken,
} from "../services/api";

// Create authentication context
const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  // ================= AUTHENTICATION STATES =================

  const [user, setUser] = useState(null);

  const [token, setToken] = useState(null);

  const [loading, setLoading] = useState(false);

  const isAuthenticated = Boolean(user && token);

  // ================= LOGIN FUNCTION =================

  const login = useCallback(
    async (credentials, expectedRole) => {

      if (!isValidRole(expectedRole)) {
        throw new Error("Invalid login portal.");
      }

      setLoading(true);

      try {

        // Send actual login request to backend
        const response = await loginUser(credentials);

        // Extract actual JWT token
        const accessToken =
          response?.token ?? response?.accessToken;

        // Extract actual authenticated user details
        const authenticatedUser = {
          id: response?.user?.id ?? response?.id,

          name:
            response?.user?.name ?? response?.name,

          email:
            response?.user?.email ?? response?.email,

          role:
            response?.user?.role ?? response?.role,
        };

        // Validate access token
        if (
          typeof accessToken !== "string" ||
          !accessToken.trim()
        ) {
          throw new Error(
            "The server did not return a valid access token."
          );
        }

        // Validate authenticated role
        if (!isValidRole(authenticatedUser.role)) {
          throw new Error(
            "The server returned an unsupported user role."
          );
        }

        // Verify selected portal
        if (authenticatedUser.role !== expectedRole) {
          throw new Error(
            "This account does not belong to the selected portal."
          );
        }

        // Store actual authenticated user
        setUser(authenticatedUser);

        // Store token in React state
        setToken(accessToken);

        // Make token available to Axios
        setAccessToken(accessToken);

        return authenticatedUser;

      } finally {
        setLoading(false);
      }

    },
    []
  );

  // ================= LOGOUT FUNCTION =================

  const logout = useCallback(() => {

    // Clear authenticated user
    setUser(null);

    // Clear token from React state
    setToken(null);

    // Clear token from Axios
    clearAccessToken();

  }, []);

  // ================= ROLE VERIFICATION =================

  const hasRole = useCallback(
    (requiredRole) => {

      if (!isAuthenticated) {
        return false;
      }

      return user?.role === requiredRole;

    },
    [user, isAuthenticated]
  );

  // ================= CONTEXT VALUE =================

  const contextValue = useMemo(
    () => ({
      user,
      token,
      loading,
      isAuthenticated,
      login,
      logout,
      hasRole,
    }),
    [
      user,
      token,
      loading,
      isAuthenticated,
      login,
      logout,
      hasRole,
    ]
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

// ================= CUSTOM AUTHENTICATION HOOK =================

export function useAuth() {

  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside an AuthProvider."
    );
  }

  return context;
}

export default AuthContext;
