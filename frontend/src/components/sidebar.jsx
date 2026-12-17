
import { NavLink } from "react-router-dom";

import {
  GraduationCap,
  LayoutDashboard,
  FilePlus,
  ClipboardList,
  Users,
  Tags,
  ClipboardCheck,
  LogOut,
  X,
} from "lucide-react";

// Navigation options for each role
const navigationItems = {
  STUDENT: [
    {
      name: "Dashboard",
      path: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Submit Complaint",
      path: "/student/submit-complaint",
      icon: FilePlus,
    },
    {
      name: "My Complaints",
      path: "/student/complaints",
      icon: ClipboardList,
    },
  ],

  ADMIN: [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Manage Complaints",
      path: "/admin/complaints",
      icon: ClipboardList,
    },
    {
      name: "Manage Staff",
      path: "/admin/staff",
      icon: Users,
    },
    {
      name: "Manage Categories",
      path: "/admin/categories",
      icon: Tags,
    },
  ],

  STAFF: [
    {
      name: "Dashboard",
      path: "/staff/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Assigned Complaints",
      path: "/staff/complaints",
      icon: ClipboardCheck,
    },
  ],
};

function Sidebar({
  user,
  onLogout,
  isOpen,
  onClose,
}) {
  // Obtain role from authenticated user
  const role = user?.role;

  const links = navigationItems[role] ?? [];

  return (
    <>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-screen w-64
          bg-primary text-white z-50 flex flex-col
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >

        {/* Brand Section */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-white/15">

          <div className="flex items-center gap-3">

            <div className="bg-white/10 rounded-xl p-2">
              <GraduationCap size={30} />
            </div>

            <div>
              <h1 className="font-bold text-xl">
                CampusCare
              </h1>

              <p className="text-blue-200 text-xs">
                Smart Campus Management
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden text-white"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>

        </div>

        {/* User Information */}
        {user && (
          <div className="px-5 py-6 border-b border-white/15">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center font-semibold text-lg shrink-0">
                {user.name?.charAt(0).toUpperCase() || (
                  <Users size={20} />
                )}
              </div>

              <div className="min-w-0">

                {user.name && (
                  <p className="font-semibold truncate">
                    {user.name}
                  </p>
                )}

                {role && (
                  <p className="text-blue-200 text-xs capitalize">
                    {role.toLowerCase()}
                  </p>
                )}

              </div>

            </div>

          </div>
        )}

        {/* Navigation Section */}
        <nav
          aria-label="Dashboard navigation"
          className="flex-1 overflow-y-auto px-3 py-6"
        >

          <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider px-3 mb-4">
            Navigation
          </p>

          <div className="space-y-2">

            {links.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3
                    rounded-xl text-sm font-medium
                    transition-colors
                    ${
                      isActive
                        ? "bg-white text-primary"
                        : "text-blue-100 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >

                  <Icon size={21} className="shrink-0" />

                  <span>{item.name}</span>

                </NavLink>
              );
            })}

            {links.length === 0 && (
              <p className="text-blue-200 text-sm px-3">
                No navigation options available.
              </p>
            )}

          </div>

        </nav>

        {/* Logout Section */}
        <div className="p-4 border-t border-white/15">

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3
            px-4 py-3 rounded-xl text-blue-100
            hover:bg-red-500/20 hover:text-white
            transition-colors text-sm font-medium"
          >

            <LogOut size={21} />

            <span>Logout</span>

          </button>

        </div>

      </aside>

    </>
  );
}

export default Sidebar;
