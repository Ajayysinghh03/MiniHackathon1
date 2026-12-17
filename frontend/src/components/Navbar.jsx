
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  GraduationCap,
  ShieldCheck,
  Wrench,
  ChevronDown,
  LogIn,
  UserPlus,
  Menu,
  X,
} from "lucide-react";

// Static role-based navigation configuration
const roles = [
  {
    name: "Student",
    path: "student",
    icon: GraduationCap,
    description: "Report and track complaints",
  },
  {
    name: "Admin",
    path: "admin",
    icon: ShieldCheck,
    description: "Manage campus complaints",
  },
  {
    name: "Maintenance Staff",
    path: "staff",
    icon: Wrench,
    description: "Manage assigned tasks",
  },
];

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const navbarRef = useRef(null);
  const location = useLocation();

  // Close menus after navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Toggle dropdown
  const toggleDropdown = (dropdown) => {
    setOpenDropdown((previous) =>
      previous === dropdown ? null : dropdown
    );
  };

  // Close all menus
  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  // Active navigation styling
  const navLinkClass = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive
        ? "text-secondary"
        : "text-heading hover:text-secondary"
    }`;

  // Reusable role dropdown
  const renderRoleLinks = (type) =>
    roles.map((role) => {
      const Icon = role.icon;

      return (
        <Link
          key={role.path}
          to={`/${type}/${role.path}`}
          onClick={closeMenus}
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors"
        >

          <div className="w-11 h-11 bg-blue-100 text-primary rounded-xl flex items-center justify-center shrink-0">
            <Icon size={23} />
          </div>

          <div>

            <p className="text-sm font-semibold text-heading">
              {role.name}
            </p>

            <p className="text-xs text-muted mt-1">
              {role.description}
            </p>

          </div>

        </Link>
      );
    });

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm"
    >

      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-5 md:px-6"
      >

        <div className="h-20 flex items-center justify-between">

          {/* ================= BRAND ================= */}

          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center gap-3"
          >

            <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center">
              <GraduationCap size={30} />
            </div>

            <div>

              <h1 className="text-xl font-bold text-primary">
                CampusCare
              </h1>

              <p className="text-xs text-muted hidden sm:block">
                Smart Campus Management
              </p>

            </div>

          </Link>

          {/* ================= DESKTOP NAVIGATION ================= */}

          <div className="hidden md:flex items-center gap-8">

            <NavLink
              to="/"
              end
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkClass}
            >
              About
            </NavLink>

            {/* Login Dropdown */}
            <div className="relative">

              <button
                type="button"
                onClick={() => toggleDropdown("login")}
                aria-expanded={openDropdown === "login"}
                className={`flex items-center gap-2 font-medium transition-colors ${
                  location.pathname.startsWith("/login")
                    ? "text-secondary"
                    : "text-heading hover:text-secondary"
                }`}
              >

                <LogIn size={19} />

                Login

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    openDropdown === "login"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {openDropdown === "login" && (
                <div className="absolute right-0 top-full mt-4 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-3">

                  <p className="text-xs font-semibold text-muted uppercase tracking-wider px-3 py-2">
                    Login as
                  </p>

                  {renderRoleLinks("login")}

                </div>
              )}

            </div>

            {/* Register Dropdown */}
            <div className="relative">

              <button
                type="button"
                onClick={() => toggleDropdown("register")}
                aria-expanded={openDropdown === "register"}
                className="flex items-center gap-2 bg-primary hover:bg-secondary text-white font-semibold px-5 py-3 rounded-xl transition-colors"
              >

                <UserPlus size={19} />

                Register

                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    openDropdown === "register"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {openDropdown === "register" && (
                <div className="absolute right-0 top-full mt-4 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-3">

                  <p className="text-xs font-semibold text-muted uppercase tracking-wider px-3 py-2">
                    Register as
                  </p>

                  {renderRoleLinks("register")}

                </div>
              )}

            </div>

          </div>

          {/* ================= MOBILE MENU BUTTON ================= */}

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setOpenDropdown(null);
            }}
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            className="md:hidden text-primary p-2 rounded-lg hover:bg-blue-50"
          >

            {mobileMenuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}

          </button>

        </div>

        {/* ================= MOBILE NAVIGATION ================= */}

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-5 space-y-4 max-h-[calc(100dvh-5rem)] overflow-y-auto">

            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={(props) =>
                `block px-3 py-2 ${navLinkClass(props)}`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenus}
              className={(props) =>
                `block px-3 py-2 ${navLinkClass(props)}`
              }
            >
              About
            </NavLink>

            {/* Mobile Login */}
            <div>

              <button
                type="button"
                onClick={() => toggleDropdown("login")}
                aria-expanded={openDropdown === "login"}
                className="w-full flex items-center justify-between px-3 py-3 text-heading font-medium hover:bg-blue-50 rounded-xl"
              >

                <span className="flex items-center gap-3">
                  <LogIn size={20} />
                  Login
                </span>

                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    openDropdown === "login"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {openDropdown === "login" && (
                <div className="bg-background rounded-xl p-2 mt-2">
                  {renderRoleLinks("login")}
                </div>
              )}

            </div>

            {/* Mobile Register */}
            <div>

              <button
                type="button"
                onClick={() => toggleDropdown("register")}
                aria-expanded={openDropdown === "register"}
                className="w-full flex items-center justify-between bg-primary text-white px-4 py-3 rounded-xl font-semibold"
              >

                <span className="flex items-center gap-3">
                  <UserPlus size={20} />
                  Register
                </span>

                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    openDropdown === "register"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {openDropdown === "register" && (
                <div className="bg-background rounded-xl p-2 mt-2">
                  {renderRoleLinks("register")}
                </div>
              )}

            </div>

          </div>
        )}

      </nav>

    </header>
  );
}

export default Navbar;
