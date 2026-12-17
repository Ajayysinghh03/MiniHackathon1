
import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  ClipboardList,
  Clock,
  LoaderCircle,
  CheckCircle2,
  Plus,
  ArrowRight,
  AlertCircle,
  RefreshCw,
  GraduationCap,
  MapPin,
  Inbox,
  ChartPie,
} from "lucide-react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

import { useAuth } from "../../context/AuthContext";

import {
  getComplaints,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import Loader from "../../components/Loader";

// ================= CHART COLORS =================

const COLORS = {
  PENDING: "#F59E0B",
  IN_PROGRESS: "#7C3AED",
  RESOLVED: "#16A34A",
  OTHER: "#94A3B8",
};

// ================= HELPER FUNCTIONS =================

const normalizeStatus = (status) => {
  return typeof status === "string"
    ? status.trim().toUpperCase().replace(/[\s-]+/g, "_")
    : "";
};

const formatDate = (date) => {

  if (!date) return "Date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getCategoryName = (complaint) => {
  return (
    complaint.category?.name ??
    complaint.categoryName ??
    (typeof complaint.category === "string"
      ? complaint.category
      : "Category unavailable")
  );
};

// ================= STUDENT DASHBOARD =================

function StudentDashboard() {

  const { user } = useAuth();

  // ================= STATES =================

  const [complaints, setComplaints] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);

  // ================= FETCH ACTUAL COMPLAINTS =================

  useEffect(() => {

    const controller = new AbortController();

    const fetchDashboardData = async () => {

      setLoading(true);
      setError("");
      setComplaints(null);

      try {

        // Backend must return only this student's complaints
        const response = await getComplaints(
          {},
          controller.signal
        );

        // Validate actual response structure
        if (!Array.isArray(response)) {
          throw new Error(
            "Unexpected complaint response format."
          );
        }

        if (!controller.signal.aborted) {
          setComplaints(response);
        }

      } catch (error) {

        if (!controller.signal.aborted) {
          setError(getComplaintErrorMessage(error));
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchDashboardData();

    return () => controller.abort();

  }, [refreshKey, user?.id]);

  // ================= REFRESH FUNCTION =================

  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  // ================= CALCULATE ACTUAL STATISTICS =================

  const totalComplaints = complaints?.length;

  const pendingComplaints = complaints?.filter(
    (complaint) =>
      normalizeStatus(complaint.status) === "PENDING"
  ).length;

  const inProgressComplaints = complaints?.filter(
    (complaint) =>
      normalizeStatus(complaint.status) === "IN_PROGRESS"
  ).length;

  const resolvedComplaints = complaints?.filter(
    (complaint) =>
      normalizeStatus(complaint.status) === "RESOLVED"
  ).length;

  const otherComplaints = complaints
    ? totalComplaints -
      pendingComplaints -
      inProgressComplaints -
      resolvedComplaints
    : undefined;

  // ================= CHART DATA =================

  const chartData = complaints
    ? [
        {
          name: "Pending",
          value: pendingComplaints,
          color: COLORS.PENDING,
        },
        {
          name: "In Progress",
          value: inProgressComplaints,
          color: COLORS.IN_PROGRESS,
        },
        {
          name: "Resolved",
          value: resolvedComplaints,
          color: COLORS.RESOLVED,
        },
        {
          name: "Other",
          value: otherComplaints,
          color: COLORS.OTHER,
        },
      ].filter((item) => item.value > 0)
    : [];

  // ================= RECENT COMPLAINTS =================

  const recentComplaints = complaints
    ? [...complaints]
        .sort(
          (first, second) =>
            (Date.parse(second.createdAt) || 0) -
            (Date.parse(first.createdAt) || 0)
        )
        .slice(0, 5)
    : [];

  // ================= ACTUAL USER NAME =================

  const studentName =
    typeof user?.name === "string"
      ? user.name.trim()
      : "";

  // ================= DASHBOARD INTERFACE =================

  return (
    <div className="space-y-8">

      {/* ================= WELCOME SECTION ================= */}

      <section className="relative overflow-hidden bg-linear-to-br from-primary to-secondary rounded-3xl p-7 sm:p-10 text-white shadow-lg">

        <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full" />

        <div className="absolute -bottom-24 right-24 w-64 h-64 bg-white/10 rounded-full" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">

          <div>

            <div className="flex items-center gap-2 text-blue-200 text-sm font-medium mb-4">

              <GraduationCap size={22} />

              Student Dashboard

            </div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-3">

              {studentName
                ? `Welcome, ${studentName}!`
                : "Welcome to CampusCare!"}

            </h1>

            <p className="text-blue-100 max-w-xl leading-relaxed">

              Report campus issues, track your complaints
              and stay informed about their resolution.

            </p>

            <Link
              to="/student/submit-complaint"
              className="inline-flex items-center gap-2 bg-white text-primary hover:bg-blue-50 font-semibold px-5 py-3 rounded-xl mt-6 transition-colors"
            >

              <Plus size={20} />

              Submit New Complaint

            </Link>

          </div>

          <div className="hidden md:flex w-32 h-32 rounded-3xl bg-white/10 border border-white/20 items-center justify-center shrink-0">

            <ClipboardList size={72} strokeWidth={1.4} />

          </div>

        </div>

      </section>

      {/* ================= OVERVIEW HEADING ================= */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h2 className="text-2xl font-bold text-heading">

            Complaint Overview

          </h2>

          <p className="text-sm text-muted mt-1">

            Monitor the progress of your submitted complaints.

          </p>

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium text-heading hover:border-secondary hover:text-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >

          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />

          Refresh

        </button>

      </div>

      {/* ================= API ERROR STATE ================= */}

      {error && (

        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >

          <div className="flex items-start gap-3">

            <AlertCircle
              size={24}
              className="text-error shrink-0"
            />

            <div>

              <h3 className="font-semibold text-error">

                Unable to load dashboard

              </h3>

              <p className="text-sm text-red-700 mt-1">

                {error}

              </p>

            </div>

          </div>

          <button
            type="button"
            onClick={handleRefresh}
            className="bg-white border border-red-200 text-error rounded-lg px-4 py-2 text-sm font-semibold hover:bg-red-100"
          >

            Try Again

          </button>

        </div>

      )}

      {/* ================= STATISTICS CARDS ================= */}

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Complaints"
          value={totalComplaints}
          icon={ClipboardList}
          color="blue"
          description="All your submitted complaints"
          loading={loading}
        />

        <StatCard
          title="Pending"
          value={pendingComplaints}
          icon={Clock}
          color="amber"
          description="Awaiting action"
          loading={loading}
        />

        <StatCard
          title="In Progress"
          value={inProgressComplaints}
          icon={LoaderCircle}
          color="purple"
          description="Currently being addressed"
          loading={loading}
        />

        <StatCard
          title="Resolved"
          value={resolvedComplaints}
          icon={CheckCircle2}
          color="green"
          description="Successfully resolved"
          loading={loading}
        />

      </section>

      {/* ================= CHART AND QUICK ACTIONS ================= */}

      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* ================= COMPLAINT STATUS CHART ================= */}

        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-w-0">

          <h2 className="text-lg font-bold text-heading">

            Complaint Status Distribution

          </h2>

          <p className="text-sm text-muted mt-1">

            Visual breakdown of your complaint statuses.

          </p>

          {loading ? (

            <Loader message="Loading complaint statistics..." />

          ) : error ? (

            <div className="min-h-[280px] flex flex-col items-center justify-center text-muted gap-3">

              <AlertCircle size={36} />

              <p className="text-sm">

                Chart data is unavailable.

              </p>

            </div>

          ) : chartData.length > 0 ? (

            <div className="w-full h-[300px] mt-5">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="45%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={3}
                  >

                    {chartData.map((entry) => (

                      <Cell
                        key={entry.name}
                        fill={entry.color}
                      />

                    ))}

                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>

          ) : (

            <div className="min-h-[280px] flex flex-col items-center justify-center gap-3 text-center">

              <div className="w-20 h-20 rounded-full bg-slate-100 text-muted flex items-center justify-center">

                <ChartPie size={38} />

              </div>

              <h3 className="font-semibold text-heading">

                No complaint data yet

              </h3>

              <p className="text-sm text-muted">

                Your complaint statistics will appear here
                after you submit a complaint.

              </p>

            </div>

          )}

        </div>

        {/* ================= QUICK ACTIONS ================= */}

        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

          <h2 className="text-lg font-bold text-heading">

            Quick Actions

          </h2>

          <p className="text-sm text-muted mt-1 mb-6">

            Access frequently used features.

          </p>

          <div className="space-y-4">

            <Link
              to="/student/submit-complaint"
              className="flex items-center gap-4 p-4 border border-blue-100 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >

              <div className="w-11 h-11 bg-primary text-white rounded-xl flex items-center justify-center shrink-0">

                <Plus size={23} />

              </div>

              <div className="flex-1">

                <h3 className="text-sm font-semibold text-heading">

                  Submit Complaint

                </h3>

                <p className="text-xs text-muted mt-1">

                  Report a new campus issue

                </p>

              </div>

              <ArrowRight
                size={18}
                className="text-primary shrink-0"
              />

            </Link>

            <Link
              to="/student/complaints"
              className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
            >

              <div className="w-11 h-11 bg-blue-100 text-primary rounded-xl flex items-center justify-center shrink-0">

                <ClipboardList size={23} />

              </div>

              <div className="flex-1">

                <h3 className="text-sm font-semibold text-heading">

                  My Complaints

                </h3>

                <p className="text-xs text-muted mt-1">

                  View your complaint history

                </p>

              </div>

              <ArrowRight
                size={18}
                className="text-primary shrink-0"
              />

            </Link>

          </div>

          <div className="mt-6 bg-slate-50 border border-slate-200 rounded-xl p-4">

            <h3 className="text-sm font-semibold text-heading mb-2">

              Complaint Submission Tip

            </h3>

            <p className="text-xs text-muted leading-relaxed">

              Provide a clear description and accurate
              location to help the maintenance team
              understand and resolve your issue.

            </p>

          </div>

        </div>

      </section>

      {/* ================= RECENT COMPLAINTS ================= */}

      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-slate-200">

          <div>

            <h2 className="text-lg font-bold text-heading">

              Recent Complaints

            </h2>

            <p className="text-sm text-muted mt-1">

              Your latest submitted complaints.

            </p>

          </div>

          <Link
            to="/student/complaints"
            className="inline-flex items-center gap-2 text-secondary text-sm font-semibold hover:underline"
          >

            View All

            <ArrowRight size={17} />

          </Link>

        </div>

        {loading ? (

          <Loader message="Loading recent complaints..." />

        ) : error ? (

          <div className="p-10 text-center text-muted">

            <AlertCircle
              size={35}
              className="mx-auto mb-3"
            />

            <p className="text-sm">

              Unable to retrieve recent complaints.

            </p>

          </div>

        ) : recentComplaints.length === 0 ? (

          <div className="p-10 text-center flex flex-col items-center gap-3">

            <div className="w-20 h-20 bg-slate-100 rounded-full text-muted flex items-center justify-center">

              <Inbox size={38} />

            </div>

            <h3 className="font-semibold text-heading">

              No complaints submitted yet

            </h3>

            <p className="text-sm text-muted">

              Your submitted complaints will appear here.

            </p>

            <Link
              to="/student/submit-complaint"
              className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl text-sm font-semibold mt-3 hover:bg-secondary transition-colors"
            >

              <Plus size={18} />

              Submit Your First Complaint

            </Link>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left whitespace-nowrap">

              <thead className="bg-slate-50">

                <tr>

                  {[
                    "Complaint ID",
                    "Category",
                    "Location",
                    "Submitted On",
                    "Status",
                    "Action",
                  ].map((heading) => (

                    <th
                      key={heading}
                      className="px-6 py-4 text-xs font-semibold text-muted uppercase tracking-wide"
                    >

                      {heading}

                    </th>

                  ))}

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {recentComplaints.map((complaint, index) => (

                  <tr
                    key={complaint.id ?? index}
                    className="hover:bg-slate-50 transition-colors"
                  >

                    <td className="px-6 py-5 text-sm font-semibold text-primary">

                      {complaint.id ?? "Unavailable"}

                    </td>

                    <td className="px-6 py-5 text-sm text-heading">

                      {getCategoryName(complaint)}

                    </td>

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2 text-sm text-muted">

                        <MapPin size={15} />

                        {complaint.location ?? "Unavailable"}

                      </div>

                    </td>

                    <td className="px-6 py-5 text-sm text-muted">

                      {formatDate(complaint.createdAt)}

                    </td>

                    <td className="px-6 py-5">

                      <StatusBadge status={complaint.status} />

                    </td>

                    <td className="px-6 py-5">

                      {complaint.id != null ? (

                        <Link
                          to={`/student/complaints/${encodeURIComponent(complaint.id)}`}
                          className="inline-flex items-center gap-1 text-secondary text-sm font-semibold hover:underline"
                        >

                          View Details

                          <ArrowRight size={15} />

                        </Link>

                      ) : (

                        <span className="text-xs text-muted">

                          Unavailable

                        </span>

                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </section>

    </div>
  );
}

export default StudentDashboard;
