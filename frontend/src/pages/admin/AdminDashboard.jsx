
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ShieldCheck, ClipboardList, Clock, LoaderCircle,
  CheckCircle2, Users, Layers, RefreshCw,
  ArrowRight, AlertCircle, ChartPie,
} from "lucide-react";

import {
  PieChart, Pie, Cell, ResponsiveContainer,
  Tooltip, Legend,
} from "recharts";

import { useAuth } from "../../context/AuthContext";

import {
  getDashboardStats,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import StatCard from "../../components/StatCard";
import Loader from "../../components/Loader";

function AdminDashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch actual dashboard statistics
  useEffect(() => {
    const controller = new AbortController();

    const fetchStats = async () => {
      setLoading(true);
      setError("");
      setStats(null);

      try {
        const response = await getDashboardStats(
          controller.signal
        );

        if (!response || typeof response !== "object" ||
            Array.isArray(response)) {
          throw new Error("Unexpected dashboard response format.");
        }

        if (!controller.signal.aborted) {
          setStats(response);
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

    fetchStats();

    return () => controller.abort();
  }, [refreshKey]);

  // Statistics configuration
  const statCards = [
    {
      title: "Total Complaints",
      value: stats?.totalComplaints,
      icon: ClipboardList,
      color: "blue",
    },
    {
      title: "Pending",
      value: stats?.pendingComplaints,
      icon: Clock,
      color: "amber",
    },
    {
      title: "In Progress",
      value: stats?.inProgressComplaints,
      icon: LoaderCircle,
      color: "purple",
    },
    {
      title: "Resolved",
      value: stats?.resolvedComplaints,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  // Chart data from backend statistics
  const statusData = [
    {
      name: "Pending",
      value: stats?.pendingComplaints,
      color: "#F59E0B",
    },
    {
      name: "In Progress",
      value: stats?.inProgressComplaints,
      color: "#7C3AED",
    },
    {
      name: "Resolved",
      value: stats?.resolvedComplaints,
      color: "#16A34A",
    },
  ];

  const validChartData = statusData.every(
    (item) =>
      typeof item.value === "number" &&
      Number.isFinite(item.value) &&
      item.value >= 0
  );

  const chartData = validChartData
    ? statusData.filter((item) => item.value > 0)
    : [];

  // Quick navigation
  const actions = [
    {
      title: "Manage Complaints",
      description: "Review and assign campus complaints",
      icon: ClipboardList,
      path: "/admin/complaints",
    },
    {
      title: "Manage Staff",
      description: "Manage maintenance staff records",
      icon: Users,
      path: "/admin/staff",
    },
    {
      title: "Manage Categories",
      description: "Manage complaint categories",
      icon: Layers,
      path: "/admin/categories",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Welcome Section */}
      <section className="bg-linear-to-br from-primary to-secondary rounded-3xl p-8 text-white flex items-center justify-between gap-5">

        <div>
          <p className="text-blue-200 text-sm mb-3">
            Administration Portal
          </p>

          <h1 className="text-3xl font-bold">
            {user?.name
              ? `Welcome, ${user.name}!`
              : "Welcome to the Admin Dashboard!"}
          </h1>

          <p className="text-blue-100 mt-3">
            Monitor complaints and manage campus maintenance.
          </p>

          <Link
            to="/admin/complaints"
            className="inline-flex items-center gap-2 bg-white text-primary px-5 py-3 rounded-xl font-semibold mt-5"
          >
            Manage Complaints <ArrowRight size={18} />
          </Link>
        </div>

        <ShieldCheck size={85} className="hidden md:block" />

      </section>

      {/* Overview Header */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-heading">
          Campus Complaint Overview
        </h2>

        <button
          onClick={() => setRefreshKey((key) => key + 1)}
          disabled={loading}
          className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3 text-error">
          <AlertCircle size={22} />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((card) => (
          <StatCard
            key={card.title}
            {...card}
            loading={loading}
          />
        ))}
      </section>

      {/* Analytics and Quick Actions */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Complaint Chart */}
        <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm min-w-0">

          <h2 className="text-xl font-bold text-heading">
            Complaint Status Distribution
          </h2>

          <p className="text-sm text-muted mt-2">
            Campus-wide complaint statistics.
          </p>

          {loading ? (
            <Loader message="Loading statistics..." />
          ) : error || !validChartData ? (
            <p className="text-center text-muted py-24">
              Chart data unavailable.
            </p>
          ) : chartData.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-muted">
              <ChartPie size={45} />
              <p>No complaints available for analysis.</p>
            </div>
          ) : (
            <div className="h-80 mt-5">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {chartData.map((item) => (
                      <Cell key={item.name} fill={item.color} />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

        </div>

        {/* Quick Actions */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

          <h2 className="text-xl font-bold text-heading mb-5">
            Quick Actions
          </h2>

          <div className="space-y-4">
            {actions.map(({ title, description, icon: Icon, path }) => (
              <Link
                key={path}
                to={path}
                className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-colors"
              >
                <div className="bg-primary text-white p-3 rounded-xl">
                  <Icon size={22} />
                </div>

                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-heading">
                    {title}
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    {description}
                  </p>
                </div>

                <ArrowRight size={18} className="text-primary" />
              </Link>
            ))}
          </div>

        </div>

      </section>
    </div>
  );
}

export default AdminDashboard;
