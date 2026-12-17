
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  Wrench, ClipboardList, Clock, LoaderCircle,
  CheckCircle2, ArrowRight, RefreshCw,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import {
  getComplaints,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import StatCard from "../../components/StatCard";
import StatusBadge from "../../components/StatusBadge";
import Loader from "../../components/Loader";

function StaffDashboard() {
  const { user } = useAuth();

  const [complaints, setComplaints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch assigned complaints
  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError("");
      setComplaints(null);

      try {
        const data = await getComplaints({}, controller.signal);

        if (
          !Array.isArray(data) ||
          !data.every((item) => item && item.id != null)
        ) {
          throw new Error("Unexpected complaint response format.");
        }

        if (!controller.signal.aborted) {
          setComplaints(data);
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

    fetchData();
    return () => controller.abort();
  }, [refreshKey]);

  const refresh = () => setRefreshKey((key) => key + 1);

  // Calculate actual statistics
  const countByStatus = (status) =>
    complaints?.filter(
      (item) => item.status === status
    ).length;

  const cards = [
    {
      title: "Assigned Complaints",
      value: complaints?.length,
      icon: ClipboardList,
      color: "blue",
    },
    {
      title: "Pending",
      value: countByStatus("PENDING"),
      icon: Clock,
      color: "amber",
    },
    {
      title: "In Progress",
      value: countByStatus("IN_PROGRESS"),
      icon: LoaderCircle,
      color: "purple",
    },
    {
      title: "Resolved",
      value: countByStatus("RESOLVED"),
      icon: CheckCircle2,
      color: "green",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Welcome Section */}
      <section className="bg-linear-to-br from-primary to-secondary rounded-3xl p-8 text-white flex items-center justify-between gap-5">

        <div>
          <p className="text-blue-200 text-sm mb-3">
            Maintenance Staff Portal
          </p>

          <h1 className="text-3xl font-bold">
            {user?.name
              ? `Welcome, ${user.name}!`
              : "Welcome to the Staff Dashboard!"}
          </h1>

          <p className="text-blue-100 mt-3">
            Manage assigned complaints and update their progress.
          </p>

          <Link
            to="/staff/complaints"
            className="inline-flex items-center gap-2 bg-white text-primary px-5 py-3 rounded-xl font-semibold mt-5"
          >
            View Assigned Complaints
            <ArrowRight size={18} />
          </Link>
        </div>

        <Wrench size={80} className="hidden md:block" />

      </section>

      {/* Overview Header */}
      <div className="flex items-center justify-between gap-4">

        <h2 className="text-2xl font-bold text-heading">
          Work Overview
        </h2>

        <button
          onClick={refresh}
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
        <p role="alert" className="bg-red-50 border border-red-200 text-error rounded-xl p-4">
          {error}
        </p>
      )}

      {/* Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {cards.map((card) => (
          <StatCard
            key={card.title}
            {...card}
            loading={loading}
          />
        ))}

      </section>

      {/* Assigned Complaints */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-6 border-b border-slate-200 flex items-center justify-between">

          <h2 className="text-xl font-bold text-heading">
            Assigned Complaints
          </h2>

          <Link
            to="/staff/complaints"
            className="text-secondary text-sm font-semibold flex items-center gap-2"
          >
            View All <ArrowRight size={17} />
          </Link>

        </div>

        {loading ? (
          <Loader message="Fetching assigned complaints..." />
        ) : error ? (
          <div className="p-10 text-center text-error">
            <p>Unable to load assigned complaints.</p>

            <button
              onClick={refresh}
              className="mt-3 text-secondary font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : !complaints?.length ? (
          <p className="p-12 text-center text-muted">
            No complaints have been assigned to you yet.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-muted">
                <tr>
                  {["ID", "Category", "Location", "Status"].map(
                    (heading) => (
                      <th key={heading} className="p-4">
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {complaints.slice(0, 5).map((complaint) => (
                  <tr key={complaint.id} className="hover:bg-slate-50">

                    <td className="p-4 font-semibold text-primary">
                      #{complaint.id}
                    </td>

                    <td className="p-4">
                      {complaint.category?.name ??
                        complaint.categoryName ??
                        (typeof complaint.category === "string"
                          ? complaint.category
                          : "Unavailable")}
                    </td>

                    <td className="p-4">
                      {complaint.location ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      <StatusBadge status={complaint.status} />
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

export default StaffDashboard;
