
import { useState } from "react";

import {
  Link,
  useParams,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  GraduationCap,
  ShieldCheck,
  Wrench,
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

import {
  getDashboardRoute,
  getAuthErrorMessage,
} from "../services/authService";

// ================= ROLE CONFIGURATION =================

const roleConfig = {
  student: {
    role: "STUDENT",
    title: "Student",
    icon: GraduationCap,
    heading: "Your Voice Matters.",
    description:
      "Access your student portal to report campus issues and track their resolution.",

    benefits: [
      "Submit campus complaints",
      "Track complaint status",
      "View complaint history",
      "Stay informed about resolutions",
    ],
  },

  admin: {
    role: "ADMIN",
    title: "Admin",
    icon: ShieldCheck,
    heading: "Manage. Monitor. Improve.",
    description:
      "Access the administration portal to manage campus complaints and maintenance operations.",

    benefits: [
      "Monitor campus complaints",
      "Assign maintenance staff",
      "Manage complaint categories",
      "View dashboard analytics",
    ],
  },

  staff: {
    role: "STAFF",
    title: "Maintenance Staff",
    icon: Wrench,
    heading: "Make Every Resolution Count.",
    description:
      "Access your maintenance portal to manage assigned complaints and update their progress.",

    benefits: [
      "View assigned complaints",
      "Manage maintenance tasks",
      "Update complaint status",
      "Track completed resolutions",
    ],
  },
};

// ================= REUSABLE LOGIN FORM =================

function LoginForm({ config, rolePath }) {

  const navigate = useNavigate();

  // Access global authentication context
  const {
    login,
    loading,
    isAuthenticated,
    user,
  } = useAuth();

  const Icon = config.icon;

  // ================= FORM STATES =================

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");

  // ================= INPUT HANDLING =================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // ================= LOGIN SUBMISSION =================

  const handleSubmit = async (event) => {

    event.preventDefault();

    setError("");

    if (loading) {
      return;
    }

    // Validate required fields
    if (
      !formData.email.trim() ||
      !formData.password
    ) {
      setError("Please enter your email and password.");
      return;
    }

    try {

      // Send actual credentials through AuthContext
      const authenticatedUser = await login(
        {
          email: formData.email.trim(),
          password: formData.password,
        },
        config.role
      );

      // Determine dashboard from actual backend role
      const dashboardPath = getDashboardRoute(
        authenticatedUser.role
      );

      // Display success only after authentication
      toast.success("Login successful!");

      // Redirect to the appropriate dashboard
      navigate(dashboardPath, {
        replace: true,
      });

    } catch (error) {

      // Display actual authentication failure
      setError(getAuthErrorMessage(error));

    }
  };

  // Redirect users who are already authenticated
  if (isAuthenticated && user) {
    return (
      <Navigate
        to={getDashboardRoute(user.role)}
        replace
      />
    );
  }

  // ================= LOGIN INTERFACE =================

  return (
    <section className="min-h-[85vh] bg-background flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden grid lg:grid-cols-2">

        {/* ================= LEFT INFORMATION PANEL ================= */}

        <div className="bg-linear-to-br from-primary to-secondary text-white p-10 lg:p-12 flex flex-col justify-center relative overflow-hidden">

          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />

          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full" />

          <div className="relative z-10">

            <div className="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center mb-8">

              <Icon size={42} />

            </div>

            <p className="text-blue-200 text-sm font-semibold uppercase tracking-widest mb-3">

              {config.title} Portal

            </p>

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-5">

              {config.heading}

            </h1>

            <p className="text-blue-100 leading-relaxed mb-9">

              {config.description}

            </p>

            <div className="space-y-5">

              {config.benefits.map((benefit) => (

                <div
                  key={benefit}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    size={21}
                    className="text-blue-200 shrink-0"
                  />

                  <span className="text-sm text-blue-50">

                    {benefit}

                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* ================= RIGHT LOGIN PANEL ================= */}

        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">

          {/* Back Link */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors mb-7 self-start"
          >

            <ArrowLeft size={16} />

            Back to Home

          </Link>

          {/* Login Heading */}
          <div className="mb-8">

            <div className="w-14 h-14 bg-blue-100 text-primary rounded-xl flex items-center justify-center mb-5">

              <Icon size={28} />

            </div>

            <h2 className="text-3xl font-bold text-heading mb-2">

              {config.title} Login

            </h2>

            <p className="text-muted text-sm">

              Enter your credentials to access your portal.

            </p>

          </div>

          {/* ================= ERROR MESSAGE ================= */}

          {error && (

            <div
              role="alert"
              className="flex items-start gap-3 bg-red-50 border border-red-200 text-error rounded-xl p-4 mb-6"
            >

              <AlertCircle
                size={20}
                className="shrink-0 mt-0.5"
              />

              <p className="text-sm leading-relaxed">

                {error}

              </p>

            </div>

          )}

          {/* ================= LOGIN FORM ================= */}

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            {/* Email Field */}
            <div>

              <label
                htmlFor="email"
                className="block text-sm font-semibold text-heading mb-2"
              >

                Email Address

              </label>

              <div className="relative">

                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-xl py-3.5 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-200 focus:border-secondary transition-all disabled:bg-slate-100"
                />

              </div>

            </div>

            {/* Password Field */}
            <div>

              <label
                htmlFor="password"
                className="block text-sm font-semibold text-heading mb-2"
              >

                Password

              </label>

              <div className="relative">

                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                />

                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-xl py-3.5 pl-12 pr-12 text-sm outline-none focus:ring-2 focus:ring-blue-200 focus:border-secondary transition-all disabled:bg-slate-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword((previous) => !previous)
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  disabled={loading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
                >

                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}

                </button>

              </div>

            </div>

            {/* ================= LOGIN BUTTON ================= */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-secondary text-white rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >

              {loading ? (

                <>

                  <LoaderCircle
                    size={20}
                    className="animate-spin"
                  />

                  Signing in...

                </>

              ) : (

                <>

                  <LogIn size={20} />

                  Login as {config.title}

                </>

              )}

            </button>

          </form>

          {/* ================= REGISTRATION LINK ================= */}

          <div className="mt-7 text-center">

            <p className="text-sm text-muted">

              Don't have an account?{" "}

              <Link
                to={`/register/${rolePath}`}
                className="text-secondary font-semibold hover:underline"
              >

                Register here

              </Link>

            </p>

          </div>

          {/* ================= SECURITY INFORMATION ================= */}

          <div className="mt-8 pt-6 border-t border-slate-200">

            <div className="flex items-center justify-center gap-2 text-xs text-muted">

              <ShieldCheck
                size={16}
                className="text-primary"
              />

              Role-based account access

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

// ================= MAIN LOGIN COMPONENT =================

function Login() {

  const { role } = useParams();

  // Handle missing role
  if (!role) {
    return <Navigate to="/login/student" replace />;
  }

  // Handle invalid role
  if (!Object.hasOwn(roleConfig, role)) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <LoginForm
      key={role}
      config={roleConfig[role]}
      rolePath={role}
    />
  );
}

export default Login;
