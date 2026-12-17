
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ShieldCheck,
  Clock,
  Users,
  CircleCheck,
  Heart,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-primary text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Section 1: Brand Information */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5">

              <div className="bg-secondary p-2.5 rounded-xl">
                <GraduationCap size={30} />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  CampusCare
                </h2>

                <p className="text-xs text-blue-200">
                  Smart Campus Solutions
                </p>
              </div>

            </Link>

            <p className="text-blue-100 text-sm leading-relaxed">
              Empowering students to report campus issues
              and build a better, safer and smarter campus
              together.
            </p>
          </div>

          {/* Section 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-blue-100 text-sm">

              <Link to="/" className="hover:text-white">
                Home
              </Link>

              <Link to="/about" className="hover:text-white">
                About Us
              </Link>

              <Link to="/login" className="hover:text-white">
                Login
              </Link>

              <Link to="/register" className="hover:text-white">
                Register
              </Link>

            </div>
          </div>

          {/* Section 3: Our Mission */}
          <div>
            <h3 className="text-lg font-semibold mb-5">
              Our Mission
            </h3>

            <div className="flex flex-col gap-4 text-blue-100 text-sm">

              <div className="flex items-center gap-3">
                <ShieldCheck size={19} className="text-blue-300" />
                <span>Safe Campus</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock size={19} className="text-blue-300" />
                <span>Timely Resolution</span>
              </div>

              <div className="flex items-center gap-3">
                <Users size={19} className="text-blue-300" />
                <span>Student Empowerment</span>
              </div>

              <div className="flex items-center gap-3">
                <CircleCheck size={19} className="text-blue-300" />
                <span>Transparent Tracking</span>
              </div>

            </div>
          </div>

        </div>

        {/* Footer Bottom Section */}
        <div className="border-t border-blue-400/30 mt-10 pt-6">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-blue-200">

            <p>
              © {new Date().getFullYear()} CampusCare.
              All rights reserved.
            </p>

            <div className="flex items-center gap-2">
              <span>Building a Better Campus Together</span>
              <Heart size={16} className="text-blue-300" />
            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
