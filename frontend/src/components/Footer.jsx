
import { Link } from "react-router-dom";

import {
  GraduationCap,
  ShieldCheck,
  Wrench,
  ArrowRight,
  Heart,
  Users,
  Clock,
  CheckCircle2,
} from "lucide-react";

// Static navigation links
const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
];

const studentLinks = [
  {
    label: "Student Registration",
    path: "/register/student",
  },
  {
    label: "Student Login",
    path: "/login/student",
  },
];

const adminLinks = [
  {
    label: "Admin Registration",
    path: "/register/admin",
  },
  {
    label: "Admin Login",
    path: "/login/admin",
  },
];

const staffLinks = [
  {
    label: "Staff Registration",
    path: "/register/staff",
  },
  {
    label: "Staff Login",
    path: "/login/staff",
  },
];

// Informational platform values
const platformValues = [
  {
    icon: ShieldCheck,
    label: "Secure Access",
  },
  {
    icon: Clock,
    label: "Complaint Tracking",
  },
  {
    icon: Users,
    label: "Campus Collaboration",
  },
  {
    icon: CheckCircle2,
    label: "Efficient Resolution",
  },
];

// Reusable footer navigation component
function FooterLinks({ links }) {
  return (
    <ul className="space-y-3">

      {links.map((link) => (
        <li key={link.path}>

          <Link
            to={link.path}
            className="group inline-flex items-center gap-2 text-blue-100 hover:text-white text-sm transition-colors"
          >

            <ArrowRight
              size={14}
              className="shrink-0 group-hover:translate-x-1 transition-transform"
            />

            {link.label}

          </Link>

        </li>
      ))}

    </ul>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-white">

      {/* ================= MAIN FOOTER ================= */}

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ================= BRAND SECTION ================= */}

          <div>

            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-5"
            >

              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <GraduationCap size={30} />
              </div>

              <div>

                <h2 className="text-xl font-bold">
                  CampusCare
                </h2>

                <p className="text-xs text-blue-200">
                  Smart Campus Management
                </p>

              </div>

            </Link>

            <p className="text-blue-100 text-sm leading-relaxed mb-5">
              A centralized platform connecting students,
              administrators and maintenance staff to
              report, manage and resolve campus issues.
            </p>

            <p className="text-white font-semibold text-sm">
              Your Campus. Your Voice.
              <br />
              Our Responsibility.
            </p>

          </div>

          {/* ================= QUICK LINKS ================= */}

          <div>

            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <FooterLinks links={quickLinks} />

            <div className="mt-7">

              <h4 className="font-semibold text-sm mb-4">
                Our Mission
              </h4>

              <p className="text-blue-100 text-sm leading-relaxed">
                Creating a more organized, transparent
                and responsive campus environment.
              </p>

            </div>

          </div>

          {/* ================= STUDENT PORTAL ================= */}

          <div>

            <div className="flex items-center gap-2 mb-5">

              <GraduationCap
                size={22}
                className="text-blue-200"
              />

              <h3 className="text-lg font-semibold">
                Student Portal
              </h3>

            </div>

            <FooterLinks links={studentLinks} />

            <p className="text-blue-200 text-sm leading-relaxed mt-5">
              Report campus issues, track complaints
              and stay informed about their resolution.
            </p>

          </div>

          {/* ================= ADMIN AND STAFF ================= */}

          <div>

            {/* Admin Portal */}
            <div className="mb-7">

              <div className="flex items-center gap-2 mb-5">

                <ShieldCheck
                  size={21}
                  className="text-blue-200"
                />

                <h3 className="text-lg font-semibold">
                  Admin Portal
                </h3>

              </div>

              <FooterLinks links={adminLinks} />

            </div>

            {/* Maintenance Staff Portal */}
            <div>

              <div className="flex items-center gap-2 mb-5">

                <Wrench
                  size={21}
                  className="text-blue-200"
                />

                <h3 className="text-lg font-semibold">
                  Maintenance Staff
                </h3>

              </div>

              <FooterLinks links={staffLinks} />

            </div>

          </div>

        </div>

        {/* ================= PLATFORM VALUES ================= */}

        <div className="border-t border-white/15 mt-12 pt-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {platformValues.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.label}
                  className="flex items-center justify-center gap-3"
                >

                  <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">

                    <Icon
                      size={21}
                      className="text-blue-100"
                    />

                  </div>

                  <span className="text-sm text-blue-100 font-medium">
                    {value.label}
                  </span>

                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* ================= BOTTOM FOOTER ================= */}

      <div className="bg-black/15 border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">

          <p className="text-sm text-blue-200 text-center">
            © {currentYear} CampusCare. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-sm text-blue-200">

            <span>Built with</span>

            <Heart
              size={16}
              className="text-red-400 fill-red-400"
            />

            <span>for a better campus.</span>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
