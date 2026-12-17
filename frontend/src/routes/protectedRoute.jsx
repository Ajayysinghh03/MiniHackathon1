
import {
  Navigate,
  Outlet,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Loader from "../components/Loader";

import {
  getDashboardRoute,
  isValidRole,
} from "../services/authService";

// Role-specific login routes
const loginRoutes = {
  STUDENT: "/login/student",
  ADMIN: "/login/admin",
  STAFF: "/login/staff",
};

function ProtectedRoute({
  allowedRoles = [],
  children,
}) {
  const {
    user,
    isAuthenticated,
    loading,
  } = useAuth();

  const location = useLocation();

  // ================= LOADING STATE =================

  if (loading) {
    return (
      <Loader
        message="Verifying your access..."
        fullScreen={true}
        size="lg"
      />
    );
  }

  // ================= AUTHENTICATION CHECK =================

  if (!isAuthenticated || !user) {

    // Determine the appropriate login portal
    const requiredRole = allowedRoles[0];

    const loginPath = isValidRole(requiredRole)
      ? loginRoutes[requiredRole]
      : "/";

    return (
      <Navigate
        to={loginPath}
        state={{ from: location }}
        replace
      />
    );
  }

  // ================= ROLE VALIDATION =================

  if (!isValidRole(user.role)) {
    return <Navigate to="/" replace />;
  }

  // ================= AUTHORIZATION CHECK =================

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user.role)
  ) {

    // Redirect to the user's own dashboard
    return (
      <Navigate
        to={getDashboardRoute(user.role)}
        replace
      />
    );
  }

  // ================= AUTHORIZED ACCESS =================

  return children ?? <Outlet />;
}

export default ProtectedRoute;
