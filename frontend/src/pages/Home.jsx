import { Link } from "react-router-dom";

import {
  GraduationCap,
  ShieldCheck,
  Wrench,
  ArrowRight,
  UserPlus,
  LogIn,
  MessageSquare,
  ClipboardList,
  CheckCircle2,
  Clock,
  Users,
  Building2,
  MapPin,
  Bell,
} from "lucide-react";

// Static portal navigation configuration
const portals = [
  {
    title: "Student",
    role: "student",
    icon: GraduationCap,
    description:
      "Report campus issues, track your complaints and stay informed about their resolution.",
    features: [
      "Submit campus complaints",
      "Track complaint status",
      "View complaint history",
    ],
  },
  {
    title: "Admin",
    role: "admin",
    icon: ShieldCheck,
    description:
      "Monitor campus complaints, assign maintenance staff and manage campus operations.",
    features: [
      "Monitor all complaints",
      "Assign maintenance staff",
      "View dashboard statistics",
    ],
  },
  {
    title: "Maintenance Staff",
    role: "staff",
    icon: Wrench,
    description:
      "View assigned complaints, manage maintenance tasks and update resolution progress.",
    features: [
      "View assigned complaints",
      "Update complaint status",
      "Manage resolution tasks",
    ],
  },
];

// Informational workflow
const steps = [
  {
    icon: MessageSquare,
    title: "Report an Issue",
    description:
      "Students submit complaints with category, location and description.",
  },
  {
    icon: ClipboardList,
    title: "Review and Assign",
    description:
      "Administrators review complaints and assign maintenance staff.",
  },
  {
    icon: Wrench,
    title: "Work in Progress",
    description:
      "Maintenance staff work on assigned complaints and update their status.",
  },
  {
    icon: CheckCircle2,
    title: "Issue Resolved",
    description:
      "Students can track the progress and final resolution of their complaints.",
  },
];

const benefits = [
  {
    icon: Clock,
    title: "Real-Time Tracking",
    description:
      "Stay informed about the current status of your complaints.",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Access",
    description:
      "Dedicated portals for students, administrators and maintenance staff.",
  },
  {
    icon: Users,
    title: "Better Collaboration",
    description:
      "Connect students and campus authorities through one platform.",
  },
  {
    icon: Building2,
    title: "Improved Campus",
    description:
      "Support a cleaner, safer and better-maintained campus environment.",
  },
];

function Home() {
  return (
    <main className="bg-background">

      {/* ================= HERO SECTION ================= */}

      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100">

        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24 grid lg:grid-cols-2 gap-12 items-center">

          {/* Hero Content */}
          <div>

            <div className="inline-flex items-center gap-2 bg-blue-100 text-primary rounded-full px-4 py-2 text-sm font-semibold mb-6">
              <GraduationCap size={19} />
              Smart Campus Management
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-heading leading-tight mb-6">

              Your Campus.
              <br />

              Your Voice.
              <br />

              <span className="text-primary">
                Our Responsibility.
              </span>

            </h1>

            <p className="text-muted text-lg leading-relaxed max-w-xl mb-8">
              A centralized platform connecting students,
              administrators and maintenance staff to report,
              manage and resolve campus issues efficiently.
            </p>

            <a
              href="#portals"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-semibold px-7 py-4 rounded-xl transition-colors"
            >
              Choose Your Portal
              <ArrowRight size={21} />
            </a>

          </div>

          {/* Hero Illustration */}
          <div className="relative min-h-[360px] flex items-center justify-center">

            <div className="absolute w-72 h-72 md:w-96 md:h-96 bg-blue-200/50 rounded-full blur-3xl" />

            <div className="relative w-full max-w-md bg-white border border-blue-100 rounded-3xl shadow-xl p-7">

              <div className="flex items-center gap-4 mb-7">

                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center">
                  <Building2 size={34} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-heading">
                    CampusCare
                  </h2>

                  <p className="text-sm text-muted">
                    Connected Campus Community
                  </p>
                </div>

              </div>

              <div className="space-y-4">

                <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">

                  <div className="bg-blue-100 text-primary rounded-xl p-3">
                    <GraduationCap size={25} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-heading">
                      Students
                    </h3>

                    <p className="text-sm text-muted">
                      Report and track issues
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">

                  <div className="bg-blue-100 text-primary rounded-xl p-3">
                    <ShieldCheck size={25} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-heading">
                      Administrators
                    </h3>

                    <p className="text-sm text-muted">
                      Review and manage complaints
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-4 bg-blue-50 rounded-xl p-4">

                  <div className="bg-blue-100 text-primary rounded-xl p-3">
                    <Wrench size={25} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-heading">
                      Maintenance Staff
                    </h3>

                    <p className="text-sm text-muted">
                      Work towards issue resolution
                    </p>
                  </div>

                </div>

              </div>

            </div>

            <div className="absolute -top-2 right-2 bg-white shadow-lg rounded-xl p-4 text-primary hidden md:block">
              <Bell size={26} />
            </div>

            <div className="absolute bottom-0 left-0 bg-white shadow-lg rounded-xl p-4 text-primary hidden md:block">
              <MapPin size={26} />
            </div>

          </div>

        </div>

      </section>

      {/* ================= ROLE SELECTION ================= */}

      <section
        id="portals"
        className="max-w-7xl mx-auto px-6 py-20 scroll-mt-24"
      >

        <div className="text-center mb-12">

          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Get Started
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3 mb-4">
            Choose Your Portal
          </h2>

          <p className="text-muted max-w-2xl mx-auto">
            Select your role to register or sign in and
            access your dedicated CampusCare dashboard.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {portals.map((portal) => {
            const Icon = portal.icon;

            return (
              <article
                key={portal.role}
                className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 flex flex-col"
              >

                {/* Portal Icon */}
                <div className="w-20 h-20 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon size={40} />
                </div>

                {/* Portal Title */}
                <h3 className="text-2xl font-bold text-heading text-center mb-4">
                  {portal.title}
                </h3>

                <p className="text-muted text-center leading-relaxed mb-7">
                  {portal.description}
                </p>

                <div className="border-t border-slate-100 pt-6 mb-8 space-y-4">

                  {portal.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={19}
                        className="text-resolved shrink-0"
                      />

                      <span className="text-sm text-heading">
                        {feature}
                      </span>

                    </div>
                  ))}

                </div>

                {/* Authentication Buttons */}
                <div className="mt-auto space-y-3">

                  <Link
                    to={`/register/${portal.role}`}
                    className="w-full bg-primary hover:bg-secondary text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <UserPlus size={20} />
                    Register as {portal.title}
                  </Link>

                  <Link
                    to={`/login/${portal.role}`}
                    className="w-full border-2 border-primary text-primary hover:bg-blue-50 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogIn size={20} />
                    Login as {portal.title}
                  </Link>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* ================= HOW IT WORKS ================= */}

      <section className="bg-white border-y border-slate-100">

        <div className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-center mb-12">

            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Simple Workflow
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3 mb-4">
              How CampusCare Works
            </h2>

            <p className="text-muted">
              From reporting a complaint to its resolution.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative text-center bg-background border border-slate-100 rounded-2xl p-7"
                >

                  <div className="absolute top-4 right-4 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">
                    {index + 1}
                  </div>

                  <div className="w-16 h-16 bg-blue-100 text-primary rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-lg font-bold text-heading mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= BENEFITS SECTION ================= */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">

          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
            Our Benefits
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-heading mt-3 mb-4">
            Why Choose CampusCare?
          </h2>

          <p className="text-muted">
            One platform for a more responsive campus.
          </p>

        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >

                <div className="w-14 h-14 bg-blue-100 text-primary rounded-xl flex items-center justify-center mb-5">
                  <Icon size={27} />
                </div>

                <h3 className="text-lg font-bold text-heading mb-3">
                  {benefit.title}
                </h3>

                <p className="text-muted text-sm leading-relaxed">
                  {benefit.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className="bg-primary text-white">

        <div className="max-w-5xl mx-auto px-6 py-16 text-center">

          <h2 className="text-3xl md:text-4xl font-bold mb-5">
            Together, We Can Build a Better Campus
          </h2>

          <p className="text-blue-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Join CampusCare and contribute to a more
            organized, transparent and responsive campus
            environment.
          </p>

          <a
            href="#portals"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary hover:bg-blue-100 font-semibold px-7 py-3.5 rounded-xl transition-colors"
          >
            Get Started
            <ArrowRight size={20} />
          </a>

        </div>

      </section>

    </main>
  );
}

export default Home;
