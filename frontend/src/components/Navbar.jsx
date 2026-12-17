
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `font-medium transition-colors ${
      isActive
        ? "text-secondary"
        : "text-slate-600 hover:text-secondary"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* CampusCare Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3"
          >
            <div className="bg-secondary text-white p-2.5 rounded-xl">
              <GraduationCap size={30} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-primary">
                CampusCare
              </h1>

              <p className="text-xs text-muted">
                Smart Campus Solutions
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">

            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

          </div>

          {/* Desktop Authentication Buttons */}
          <div className="hidden md:flex items-center gap-4">

            <Link
              to="/login"
              className="text-primary font-semibold hover:text-secondary"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-secondary text-white px-5 py-2.5 rounded-lg font-medium hover:bg-primary"
            >
              Get Started
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden text-primary p-2 rounded-lg hover:bg-blue-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden flex flex-col gap-5 py-5 border-t border-slate-200"
          >

            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={navLinkClass}
            >
              About
            </NavLink>

            <Link
              to="/login"
              onClick={closeMenu}
              className="text-primary font-semibold"
            >
              Login
            </Link>

            <Link
              to="/register"
              onClick={closeMenu}
              className="bg-secondary text-white text-center px-5 py-3 rounded-lg font-medium hover:bg-primary"
            >
              Get Started
            </Link>

          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;
