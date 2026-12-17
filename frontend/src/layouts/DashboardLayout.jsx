
import { useState } from "react";

import {
  Outlet,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  Menu,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import Sidebar from "../components/Sidebar";
import Loader from "../components/Loader";

import { useAuth } from "../context/AuthContext";

// ================= ROLE CONFIGURATION =================

const roleLabels = {
  STUDENT: "Student Portal",
  ADMIN: "Admin Portal",
  STAFF: "Maintenance Staff Portal",
};

const loginRoutes = {
  STUDENT: "/login/student",
  ADMIN: "/login/admin",
  STAFF: "/login/staff",
};

// ================= DASHBOARD LAYOUT =================

function DashboardLayout() {

  const navigate = useNavigate();

  // Retrieve actual authentication information
  const {
    user,
    logout,
    loading,
    isAuthenticated,
  } = useAuth();

  // Mobile sidebar state
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  // ================= LOGOUT FUNCTION =================

  const handleLogout = () => {

    // Determine login page before clearing user
    const loginPath =
      loginRoutes[user?.role] ?? "/";

    // Clear authentication state and JWT
    logout();

    // Close mobile sidebar
    setSidebarOpen(false);

    // Display logout notification
    toast.success("You have been signed out.");

    // Redirect to the corresponding login page
    navigate(loginPath, {
      replace: true,
    });
  };

  // ================= LOADING STATE =================

  if (loading) {
    return (
      <Loader
        message="Loading your portal..."
        fullScreen={true}
        size="lg"
      />
    );
  }

  // ================= AUTHENTICATION CHECK =================

  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  // Retrieve role-specific portal title
  const portalTitle =
    roleLabels[user.role] ?? "CampusCare Portal";

  // Retrieve actual user name
  const userName =
    typeof user.name === "string"
      ? user.name.trim()
      : "";

  // Generate avatar initial from actual user name
  const userInitial = userName
    ? userName.charAt(0).toUpperCase()
    : null;

  // ================= DASHBOARD INTERFACE =================

  return (
    <div className="min-h-screen bg-background">

      {/* ================= SIDEBAR ================= */}

      <Sidebar
        user={user}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* ================= MAIN DASHBOARD AREA ================= */}

      <div className="lg:ml-64 min-h-screen flex flex-col">

        {/* ================= DASHBOARD HEADER ================= */}

        <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">

          <div className="flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-4">

            {/* Left Header Section */}
            <div className="flex items-center gap-4">

              {/* Mobile Sidebar Button */}
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open sidebar"
                className="lg:hidden p-2 rounded-lg text-heading hover:bg-slate-100 transition-colors"
              >

                <Menu size={24} />

              </button>

              {/* Portal Title */}
              <div>

                <h1 className="text-lg sm:text-xl font-bold text-heading">

                  {portalTitle}

                </h1>

                <p className="hidden sm:block text-xs text-muted mt-1">

                  CampusCare Management System

                </p>

              </div>

            </div>

            {/* Right Header Section */}
            <div className="flex items-center gap-4">

              {/* Session Indicator */}
              <div className="hidden md:flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full">

                <ShieldCheck size={16} />

                <span className="text-xs font-medium">

                  Signed in

                </span>

              </div>

              {/* User Profile */}
              <div className="flex items-center gap-3">

                {/* Actual User Initial */}
                <div className="w-11 h-11 bg-blue-100 text-primary rounded-full flex items-center justify-center font-bold shrink-0">

                  {userInitial ? (
                    userInitial
                  ) : (
                    <UserRound size={22} />
                  )}

                </div>

                {/* Actual User Information */}
                <div className="hidden sm:block">

                  {userName && (
                    <p className="text-sm font-semibold text-heading">

                      {userName}

                    </p>
                  )}

                  {user.email && (
                    <p className="text-xs text-muted max-w-48 truncate">

                      {user.email}

                    </p>
                  )}

                </div>

              </div>

            </div>

          </div>

        </header>

        {/* ================= PAGE CONTENT ================= */}

        <main className="flex-1 p-4 sm:p-6 lg:p-8">

          <Outlet />

        </main>

        {/* ================= DASHBOARD FOOTER ================= */}

        <footer className="bg-white border-t border-slate-200 px-6 py-5">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">

            <p className="text-xs text-muted">

              © {new Date().getFullYear()} CampusCare.
              All rights reserved.

            </p>

            <p className="text-xs text-muted">

              Smart Campus Complaint & Issue Management System

            </p>

          </div>

        </footer>

      </div>

    </div>
  );
}

export default DashboardLayout;
