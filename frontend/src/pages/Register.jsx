
import { useState } from "react";

import {
  Link,
  useNavigate,
  useParams,
  Navigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  GraduationCap,
  ShieldCheck,
  Wrench,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  KeyRound,
} from "lucide-react";

import {
  registerUser,
  getAuthErrorMessage,
} from "../services/authService";

// Static role-specific UI configuration
const roleConfig = {
  student: {
    role: "STUDENT",
    title: "Student",
    icon: GraduationCap,
    heading: "Your Voice Matters",
    description:
      "Join CampusCare to report campus issues and track their resolution.",
    requiresInvitation: false,
    benefits: [
      "Submit campus-related complaints",
      "Track complaint status",
      "View your complaint history",
      "Contribute to a better campus",
    ],
  },

  admin: {
    role: "ADMIN",
    title: "Admin",
    icon: ShieldCheck,
    heading: "Manage Your Campus Better",
    description:
      "Access a centralized platform to monitor complaints and manage campus operations.",
    requiresInvitation: true,
    benefits: [
      "Monitor all campus complaints",
      "Assign maintenance staff",
      "Manage complaint categories",
      "View campus analytics",
    ],
  },

  staff: {
    role: "STAFF",
    title: "Maintenance Staff",
    icon: Wrench,
    heading: "Build a Better Campus",
    description:
      "Manage assigned maintenance tasks and contribute to efficient complaint resolution.",
    requiresInvitation: true,
    benefits: [
      "View assigned complaints",
      "Manage maintenance tasks",
      "Update complaint progress",
      "Track completed resolutions",
    ],
  },
};

// Reusable input field
function InputField({
  label,
  name,
  type = "text",
  placeholder,
  icon: Icon,
  value,
  onChange,
  disabled,
  autoComplete,
  showPassword,
  onTogglePassword,
}) {
  return (
    <div>

      <label
        htmlFor={name}
        className="block text-heading font-medium mb-2"
      >
        {label}
      </label>

      <div className="relative">

        <Icon
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
        />

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          required
          className={`w-full border border-slate-300 rounded-xl py-3 pl-12 outline-none focus:ring-2 focus:ring-secondary focus:border-secondary transition ${
            onTogglePassword ? "pr-12" : "pr-4"
          }`}
        />

        {onTogglePassword && (
          <button
            type="button"
            onClick={onTogglePassword}
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary"
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>
        )}

      </div>

    </div>
  );
}

// Registration form
function RegistrationForm({ config, rolePath }) {
  const navigate = useNavigate();

  const RoleIcon = config.icon;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    invitationCode: "",
  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // Handle registration
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");

    // Required field validation
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // Password length validation
    if (formData.password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    // Confirm password validation
    if (
      formData.password !== formData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    // Invitation validation for privileged roles
    if (
      config.requiresInvitation &&
      !formData.invitationCode.trim()
    ) {
      setError("Please enter a valid invitation code.");
      return;
    }

    // Prepare actual backend request
    const requestData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    // Include invitation code only when required
    if (config.requiresInvitation) {
      requestData.invitationCode =
        formData.invitationCode.trim();
    }

    try {
      setLoading(true);

      await registerUser(
        config.role,
        requestData
      );

      toast.success(
        `${config.title} registration successful!`
      );

      navigate(`/login/${rolePath}`, {
        replace: true,
      });

    } catch (err) {
      setError(getAuthErrorMessage(err));

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-[85vh] bg-background px-5 py-12">

      <div className="max-w-6xl mx-auto">

        {/* Back Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:text-secondary font-medium mb-6"
        >
          <ArrowLeft size={19} />
          Back to Home
        </Link>

        <div className="grid md:grid-cols-2 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200">

          {/* ================= LEFT SECTION ================= */}

          <div className="hidden md:flex flex-col justify-center bg-primary text-white p-12 lg:p-14 relative overflow-hidden">

            {/* Decorative Shapes */}
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />

            <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-white/5" />

            <div className="relative">

              {/* Role Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm mb-8">
                <RoleIcon size={18} />
                {config.title} Portal
              </div>

              {/* Role Icon */}
              <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center mb-8">
                <RoleIcon size={48} />
              </div>

              <h1 className="text-4xl font-bold leading-tight mb-5">
                {config.heading}
              </h1>

              <p className="text-blue-100 leading-relaxed mb-10">
                {config.description}
              </p>

              {/* Role-specific Benefits */}
              <div className="space-y-5">

                {config.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-center gap-3 text-blue-100"
                  >

                    <CheckCircle2
                      size={22}
                      className="shrink-0"
                    />

                    <span>{benefit}</span>

                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* ================= RIGHT SECTION ================= */}

          <div className="p-8 md:p-10 lg:p-12">

            {/* Registration Heading */}
            <div className="mb-7">

              <div className="w-14 h-14 bg-blue-100 text-primary rounded-xl flex items-center justify-center mb-5">
                <UserPlus size={28} />
              </div>

              <div className="inline-flex items-center gap-2 bg-blue-50 text-primary rounded-full px-3 py-1.5 text-xs font-semibold mb-3">
                <RoleIcon size={15} />
                {config.title} Portal
              </div>

              <h2 className="text-3xl font-bold text-heading mb-2">
                {config.title} Registration
              </h2>

              <p className="text-muted">
                Create your account to access CampusCare.
              </p>

            </div>

            {/* Invitation Information */}
            {config.requiresInvitation && (
              <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">

                <ShieldCheck
                  size={22}
                  className="text-primary shrink-0"
                />

                <p className="text-sm text-primary leading-relaxed">
                  Registration for this portal requires
                  an authorized invitation code issued
                  by your campus authority.
                </p>

              </div>
            )}

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 bg-red-50 border border-red-200 text-error rounded-xl p-4 mb-6 text-sm"
              >

                <AlertCircle
                  size={20}
                  className="shrink-0"
                />

                <span>{error}</span>

              </div>
            )}

            {/* ================= REGISTRATION FORM ================= */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Full Name */}
              <InputField
                label="Full Name"
                name="name"
                placeholder="Enter your full name"
                icon={User}
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
                autoComplete="name"
              />

              {/* Email */}
              <InputField
                label="Email Address"
                name="email"
                type="email"
                placeholder="Enter your email address"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                autoComplete="email"
              />

              {/* Password */}
              <div>

                <InputField
                  label="Password"
                  name="password"
                  type={
                    showPassword ? "text" : "password"
                  }
                  placeholder="Create a password"
                  icon={Lock}
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="new-password"
                  showPassword={showPassword}
                  onTogglePassword={() =>
                    setShowPassword(!showPassword)
                  }
                />

                <p className="text-xs text-muted mt-2">
                  Password must contain at least
                  8 characters.
                </p>

              </div>

              {/* Confirm Password */}
              <InputField
                label="Confirm Password"
                name="confirmPassword"
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm your password"
                icon={Lock}
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={loading}
                autoComplete="new-password"
                showPassword={showConfirmPassword}
                onTogglePassword={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              />

              {/* Invitation Code */}
              {config.requiresInvitation && (
                <InputField
                  label="Invitation Code"
                  name="invitationCode"
                  type="password"
                  placeholder="Enter your authorized invitation code"
                  icon={KeyRound}
                  value={formData.invitationCode}
                  onChange={handleChange}
                  disabled={loading}
                  autoComplete="off"
                />
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-secondary text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >

                {loading ? (
                  <>
                    <LoaderCircle
                      size={21}
                      className="animate-spin"
                    />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <UserPlus size={21} />
                    Register as {config.title}
                  </>
                )}

              </button>

            </form>

            {/* Login Link */}
            <p className="text-center text-muted mt-7 text-sm">

              Already have an account?{" "}

              <Link
                to={`/login/${rolePath}`}
                className="text-secondary font-semibold hover:underline"
              >
                Sign In
              </Link>

            </p>

            {/* Change Role */}
            <div className="border-t border-slate-200 mt-6 pt-5 text-center">

              <Link
                to="/#portals"
                className="text-sm text-muted hover:text-secondary"
              >
                Want to register with a different role?
              </Link>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

// Main Registration Component
function Register() {
  const { role } = useParams();

  // Handle old registration links
  if (!role) {
    return <Navigate to="/register/student" replace />;
  }

  // Validate selected portal
  if (!Object.hasOwn(roleConfig, role)) {
    return <Navigate to="/not-found" replace />;
  }

  return (
    <RegistrationForm
      key={role}
      config={roleConfig[role]}
      rolePath={role}
    />
  );
}

export default Register;
