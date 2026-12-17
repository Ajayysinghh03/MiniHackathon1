
import {
  GraduationCap,
  Target,
  Eye,
  ShieldCheck,
  Users,
  Clock,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function About() {
  const objectives = [
    {
      icon: MessageSquare,
      title: "Simplified Complaint Reporting",
      description:
        "Provide students with an easy and centralized platform to report campus issues.",
    },
    {
      icon: Clock,
      title: "Transparent Complaint Tracking",
      description:
        "Allow students to monitor the progress of their submitted complaints.",
    },
    {
      icon: Users,
      title: "Efficient Issue Management",
      description:
        "Help administrators and maintenance staff coordinate complaint resolution.",
    },
    {
      icon: ShieldCheck,
      title: "Accountability and Transparency",
      description:
        "Promote responsible complaint handling through a structured management system.",
    },
  ];

  return (
    <main className="bg-background">

      {/* Hero Section */}
      <section className="bg-primary text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <GraduationCap size={44} />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            About CampusCare
          </h1>

          <p className="text-blue-100 text-lg max-w-3xl mx-auto leading-relaxed">
            A smart campus complaint and issue management
            platform designed to connect students,
            administrators, and maintenance teams for a
            better campus experience.
          </p>

        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center max-w-3xl mx-auto">

          <h2 className="text-3xl font-bold text-heading mb-5">
            What is CampusCare?
          </h2>

          <p className="text-muted leading-relaxed text-lg">
            CampusCare is a centralized digital platform
            that simplifies the process of reporting,
            managing, and resolving campus-related issues.
            It aims to improve communication between
            students and campus authorities while ensuring
            a transparent complaint resolution process.
          </p>

        </div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

            <div className="bg-blue-100 text-secondary w-14 h-14 rounded-xl flex items-center justify-center mb-5">
              <Target size={28} />
            </div>

            <h3 className="text-2xl font-bold text-heading mb-4">
              Our Mission
            </h3>

            <p className="text-muted leading-relaxed">
              To simplify campus complaint management
              through an accessible and efficient digital
              platform that encourages communication,
              accountability, and timely issue resolution.
            </p>

          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">

            <div className="bg-blue-100 text-secondary w-14 h-14 rounded-xl flex items-center justify-center mb-5">
              <Eye size={28} />
            </div>

            <h3 className="text-2xl font-bold text-heading mb-4">
              Our Vision
            </h3>

            <p className="text-muted leading-relaxed">
              To create a smarter, safer, and more
              responsive campus environment where every
              student can raise concerns and contribute
              towards continuous campus improvement.
            </p>

          </div>

        </div>
      </section>

      {/* Objectives Section */}
      <section className="bg-white py-16 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold text-heading mb-4">
              Our Objectives
            </h2>

            <p className="text-muted">
              Building a better campus through technology
              and collaboration.
            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {objectives.map((objective) => {
              const Icon = objective.icon;

              return (
                <div
                  key={objective.title}
                  className="bg-background border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-shadow"
                >

                  <div className="w-12 h-12 bg-blue-100 text-secondary rounded-xl flex items-center justify-center mb-5">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-semibold text-heading text-lg mb-3">
                    {objective.title}
                  </h3>

                  <p className="text-muted text-sm leading-relaxed">
                    {objective.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="bg-blue-50 rounded-3xl p-8 md:p-12">

          <h2 className="text-3xl font-bold text-heading mb-8">
            Why CampusCare?
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            {[
              "Centralized complaint management",
              "Easy and accessible issue reporting",
              "Complaint status tracking",
              "Improved communication",
              "Structured maintenance workflow",
              "Transparent resolution process",
            ].map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3"
              >
                <CheckCircle2
                  size={22}
                  className="text-resolved shrink-0"
                />

                <span className="text-heading">
                  {benefit}
                </span>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-primary text-white py-16 px-6 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Be a Part of a Better Campus
        </h2>

        <p className="text-blue-100 mb-8">
          Your voice matters. Together, we can improve
          our campus experience.
        </p>

        <Link
          to="/register"
          className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-7 py-3 rounded-xl hover:bg-blue-50 transition-colors"
        >
          Get Started
          <ArrowRight size={20} />
        </Link>

      </section>

    </main>
  );
}

export default About;
