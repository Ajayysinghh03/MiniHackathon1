
import { Link } from "react-router-dom";
import {
  ClipboardPlus,
  Search,
  CircleCheck,
  ShieldCheck,
  Clock,
  Users,
  ChartNoAxesCombined,
  ArrowRight,
  GraduationCap,
  MessageSquare,
  ClipboardCheck,
} from "lucide-react";

function Home() {

  const steps = [
    {
      icon: ClipboardPlus,
      title: "Report an Issue",
      description:
        "Submit complaints related to campus facilities, classrooms, hostels and other services easily.",
    },
    {
      icon: Search,
      title: "Track Progress",
      description:
        "Track your complaint using its unique complaint ID and stay informed about its current status.",
    },
    {
      icon: CircleCheck,
      title: "Get Resolution",
      description:
        "Follow your complaint until the concerned maintenance team resolves the reported issue.",
    },
  ];

  const features = [
    {
      icon: ShieldCheck,
      title: "Secure Platform",
      description:
        "Role-based access for students, administrators and maintenance staff.",
    },
    {
      icon: Clock,
      title: "Efficient Management",
      description:
        "Simplified complaint assignment and organized issue management.",
    },
    {
      icon: ChartNoAxesCombined,
      title: "Transparent Tracking",
      description:
        "Monitor complaint progress and access meaningful complaint statistics.",
    },
    {
      icon: Users,
      title: "Student Centric",
      description:
        "A simple and accessible platform designed around student needs.",
    },
  ];

  return (
    <main>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-blue-100">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28">

          <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">

            {/* Hero Text */}
            <div>

              <div className="inline-flex items-center gap-2 bg-blue-100 text-secondary px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <GraduationCap size={18} />
                SMART CAMPUS MANAGEMENT
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-heading leading-tight">

                Your Campus.
                <br />

                <span className="text-secondary">
                  Your Voice.
                </span>

                <br />

                Our Responsibility.

              </h1>

              <p className="text-muted text-lg leading-relaxed mt-6 max-w-xl">
                Report campus issues, track their progress and
                contribute to a better campus experience with
                CampusCare — your smart campus complaint and
                issue management platform.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8">

                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-7 py-3.5 rounded-xl font-semibold shadow-md hover:bg-primary hover:-translate-y-1"
                >
                  Get Started
                  <ArrowRight size={20} />
                </Link>

                <Link
                  to="/login"
                  className="border-2 border-secondary text-secondary px-7 py-3 rounded-xl font-semibold hover:bg-blue-50"
                >
                  Login
                </Link>

              </div>

            </div>

            {/* Hero Illustration */}
            <div className="relative min-h-[350px] flex items-center justify-center">

              <div className="absolute w-64 h-64 sm:w-80 sm:h-80 bg-blue-200 rounded-full opacity-50 blur-3xl" />

              <div className="relative w-full max-w-md bg-white border border-blue-100 rounded-3xl shadow-xl p-8">

                <div className="flex items-center gap-3 border-b border-slate-100 pb-5">

                  <div className="bg-secondary text-white p-3 rounded-xl">
                    <GraduationCap size={30} />
                  </div>

                  <div>
                    <h2 className="text-primary font-bold text-xl">
                      CampusCare
                    </h2>
                    <p className="text-muted text-sm">
                      Campus Support
                    </p>
                  </div>

                </div>

                <div className="space-y-5 mt-6">

                  <div className="flex items-center gap-4 bg-blue-50 p-4 rounded-xl">
                    <ClipboardPlus
                      size={30}
                      className="text-secondary shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold text-heading">
                        Report an Issue
                      </h3>
                      <p className="text-sm text-muted">
                        Raise your concerns
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-purple-50 p-4 rounded-xl">
                    <MessageSquare
                      size={30}
                      className="text-in-progress shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold text-heading">
                        Track Progress
                      </h3>
                      <p className="text-sm text-muted">
                        Stay informed
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-green-50 p-4 rounded-xl">
                    <ClipboardCheck
                      size={30}
                      className="text-resolved shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold text-heading">
                        Get Resolution
                      </h3>
                      <p className="text-sm text-muted">
                        Build a better campus
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* HOW IT WORKS SECTION */}
      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-12">

            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Simple Process
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-heading mt-3">
              How CampusCare Works
            </h2>

            <p className="text-muted mt-4">
              Three simple steps towards a better campus.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative border border-slate-200 rounded-2xl p-8 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
                >

                  <span className="absolute top-4 right-5 text-blue-100 text-4xl font-bold">
                    0{index + 1}
                  </span>

                  <div className="bg-blue-50 text-secondary w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-bold text-heading mb-3">
                    {step.title}
                  </h3>

                  <p className="text-muted leading-relaxed">
                    {step.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

      </section>


      {/* FEATURES SECTION */}
      <section className="bg-background py-20">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-12">

            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">
              Our Features
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-heading mt-3">
              Why Choose CampusCare?
            </h2>

            <p className="text-muted mt-4">
              Everything you need for smarter campus issue management.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-200 transition-all duration-300"
                >

                  <div className="bg-blue-50 text-secondary w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold text-heading mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-muted text-sm leading-relaxed">
                    {feature.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

      </section>


      {/* CALL TO ACTION SECTION */}
      <section className="bg-white py-16 px-6">

        <div className="max-w-7xl mx-auto bg-gradient-to-r from-primary to-secondary rounded-3xl px-6 py-16 text-center">

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to Make Your Campus Better?
          </h2>

          <p className="text-blue-100 mt-5 max-w-2xl mx-auto leading-relaxed">
            Join CampusCare and take the first step towards
            a safer, smarter and more responsive campus
            environment.
          </p>

          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-white text-primary px-7 py-3.5 rounded-xl font-semibold mt-8 hover:bg-blue-50 hover:-translate-y-1 shadow-md"
          >
            Create Your Account
            <ArrowRight size={20} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default Home;
