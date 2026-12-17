
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ClipboardList,
  Search,
  Plus,
  RefreshCw,
  AlertCircle,
  Inbox,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Filter,
} from "lucide-react";

import {
  getComplaints,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import Loader from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";

// ================= HELPER FUNCTIONS =================

const normalizeStatus = (status) => {
  return typeof status === "string"
    ? status.trim().toUpperCase().replace(/[\s-]+/g, "_")
    : "";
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

const formatDate = (date) => {

  if (!date) return "Unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unavailable";
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

// ================= MY COMPLAINTS COMPONENT =================

function MyComplaints() {

  const [complaints, setComplaints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // ================= FETCH COMPLAINTS =================

  useEffect(() => {

    const controller = new AbortController();

    const fetchComplaints = async () => {

      setLoading(true);
      setError("");
      setComplaints(null);

      try {

        const response = await getComplaints(
          {},
          controller.signal
        );

        if (
          !Array.isArray(response) ||
          !response.every(
            (complaint) =>
              complaint &&
              typeof complaint === "object"
          )
        ) {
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

    fetchComplaints();

    return () => controller.abort();

  }, [refreshKey]);

  // ================= REFRESH =================

  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  // ================= DYNAMIC CATEGORY OPTIONS =================

  const categories = complaints
    ? [
        ...new Set(
          complaints
            .map(getCategoryName)
            .filter(
              (category) =>
                category &&
                category !== "Category unavailable"
            )
        ),
      ].sort()
    : [];

  // ================= DYNAMIC STATUS OPTIONS =================

  const statuses = complaints
    ? [
        ...new Set(
          complaints
            .map((complaint) =>
              normalizeStatus(complaint.status)
            )
            .filter(Boolean)
        ),
      ]
    : [];

  // ================= SEARCH AND FILTER =================

  const filteredComplaints = complaints
    ? complaints
        .filter((complaint) => {

          const search = searchTerm.trim().toLowerCase();

          const matchesSearch = [
            complaint.id,
            getCategoryName(complaint),
            complaint.location,
            complaint.description,
            complaint.status,
          ].some((value) =>
            String(value ?? "")
              .toLowerCase()
              .includes(search)
          );

          const matchesStatus =
            !statusFilter ||
            normalizeStatus(complaint.status) === statusFilter;

          const matchesCategory =
            !categoryFilter ||
            getCategoryName(complaint) === categoryFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesCategory
          );

        })
        .sort(
          (first, second) =>
            (Date.parse(second.createdAt) || 0) -
            (Date.parse(first.createdAt) || 0)
        )
    : [];

  // ================= CLEAR FILTERS =================

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("");
    setCategoryFilter("");
  };

  const hasActiveFilters = Boolean(
    searchTerm.trim() ||
    statusFilter ||
    categoryFilter
  );

  const inputClass =
    "w-full border border-slate-300 rounded-xl px-4 py-3 text-sm text-heading outline-none focus:ring-2 focus:ring-blue-200 focus:border-secondary transition-all disabled:bg-slate-100";

  // ================= PAGE INTERFACE =================

  return (
    <div className="space-y-7">

      {/* Back Link */}

      <Link
        to="/student/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      {/* Page Header */}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-heading">
            My Complaints
          </h1>

          <p className="text-sm text-muted mt-2">
            View, search and track your submitted complaints.
          </p>

        </div>

        <Link
          to="/student/submit-complaint"
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white px-5 py-3 rounded-xl text-sm font-semibold transition-colors"
        >
          <Plus size={20} />
          New Complaint
        </Link>

      </div>

      {/* Search and Filters */}

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">

        <div className="flex items-center justify-between gap-3 mb-5">

          <div className="flex items-center gap-2">

            <Filter size={20} className="text-primary" />

            <h2 className="font-semibold text-heading">
              Search and Filter
            </h2>

          </div>

          {hasActiveFilters && (

            <button
              type="button"
              onClick={clearFilters}
              className="text-sm font-medium text-secondary hover:underline"
            >
              Clear Filters
            </button>

          )}

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">

          {/* Search Input */}

          <div>

            <label
              htmlFor="complaintSearch"
              className="block text-sm font-medium text-heading mb-2"
            >
              Search Complaints
            </label>

            <div className="relative">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                id="complaintSearch"
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                placeholder="Search complaints..."
                disabled={loading || Boolean(error)}
                className={`${inputClass} pl-11`}
              />

            </div>

          </div>

          {/* Status Filter */}

          <div>

            <label
              htmlFor="statusFilter"
              className="block text-sm font-medium text-heading mb-2"
            >
              Complaint Status
            </label>

            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(event.target.value)
              }
              disabled={loading || Boolean(error)}
              className={inputClass}
            >

              <option value="">All Statuses</option>

              {statuses.map((status) => (

                <option key={status} value={status}>
                  {status
                    .toLowerCase()
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (char) =>
                      char.toUpperCase()
                    )}
                </option>

              ))}

            </select>

          </div>

          {/* Category Filter */}

          <div>

            <label
              htmlFor="categoryFilter"
              className="block text-sm font-medium text-heading mb-2"
            >
              Complaint Category
            </label>

            <select
              id="categoryFilter"
              value={categoryFilter}
              onChange={(event) =>
                setCategoryFilter(event.target.value)
              }
              disabled={loading || Boolean(error)}
              className={inputClass}
            >

              <option value="">All Categories</option>

              {categories.map((category) => (

                <option key={category} value={category}>
                  {category}
                </option>

              ))}

            </select>

          </div>

          {/* Refresh Button */}

          <div className="flex items-end">

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 border border-slate-300 hover:border-secondary hover:text-secondary text-heading rounded-xl px-4 py-3 text-sm font-medium transition-colors disabled:opacity-50"
            >

              <RefreshCw
                size={18}
                className={loading ? "animate-spin" : ""}
              />

              Refresh Complaints

            </button>

          </div>

        </div>

      </section>

      {/* Complaints Table */}

      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="flex flex-wrap items-center justify-between gap-4 p-6 border-b border-slate-200">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary flex items-center justify-center">

              <ClipboardList size={25} />

            </div>

            <div>

              <h2 className="text-lg font-bold text-heading">
                Complaint History
              </h2>

              <p className="text-xs text-muted mt-1">
                Your submitted campus complaints
              </p>

            </div>

          </div>

          {!loading && !error && complaints !== null && (

            <span className="bg-blue-50 text-primary px-4 py-2 rounded-lg text-sm font-medium">

              Showing {filteredComplaints.length} of{" "}
              {complaints.length} complaints

            </span>

          )}

        </div>

        {/* Loading State */}

        {loading ? (

          <Loader message="Fetching your complaints..." />

        ) : error ? (

          /* Error State */

          <div
            role="alert"
            className="p-12 flex flex-col items-center text-center gap-4"
          >

            <div className="w-20 h-20 bg-red-50 text-error rounded-full flex items-center justify-center">

              <AlertCircle size={38} />

            </div>

            <h3 className="text-lg font-semibold text-heading">
              Unable to load complaints
            </h3>

            <p className="text-sm text-error max-w-md">
              {error}
            </p>

            <button
              type="button"
              onClick={handleRefresh}
              className="inline-flex items-center gap-2 bg-primary text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-secondary"
            >

              <RefreshCw size={18} />

              Try Again

            </button>

          </div>

        ) : filteredComplaints.length === 0 ? (

          /* Empty State */

          <div className="p-12 flex flex-col items-center text-center gap-4">

            <div className="w-20 h-20 bg-slate-100 text-muted rounded-full flex items-center justify-center">

              <Inbox size={40} />

            </div>

            <h3 className="text-lg font-semibold text-heading">

              {hasActiveFilters
                ? "No matching complaints found"
                : "No complaints submitted yet"}

            </h3>

            <p className="text-sm text-muted max-w-md">

              {hasActiveFilters
                ? "Try changing your search or filter options."
                : "Your submitted complaints will appear here."}

            </p>

            {hasActiveFilters ? (

              <button
                type="button"
                onClick={clearFilters}
                className="bg-primary text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-secondary"
              >
                Clear Filters
              </button>

            ) : (

              <Link
                to="/student/submit-complaint"
                className="inline-flex items-center gap-2 bg-primary text-white rounded-xl px-5 py-3 text-sm font-semibold hover:bg-secondary"
              >

                <Plus size={18} />

                Submit Your First Complaint

              </Link>

            )}

          </div>

        ) : (

          /* Actual Complaint Records */

          <div className="overflow-x-auto">

            <table className="w-full text-left whitespace-nowrap">

              <thead className="bg-slate-50">

                <tr>

                  {[
                    "Complaint ID",
                    "Category",
                    "Description",
                    "Location",
                    "Submitted On",
                    "Status",
                    "Action",
                  ].map((heading) => (

                    <th
                      key={heading}
                      scope="col"
                      className="px-6 py-4 text-xs font-semibold uppercase tracking-wide text-muted"
                    >

                      {heading}

                    </th>

                  ))}

                </tr>

              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredComplaints.map((complaint, index) => (

                  <tr
                    key={complaint.id ?? index}
                    className="hover:bg-slate-50 transition-colors"
                  >

                    {/* Complaint ID */}

                    <td className="px-6 py-5 text-sm font-semibold text-primary">

                      {complaint.id ?? "Unavailable"}

                    </td>

                    {/* Category */}

                    <td className="px-6 py-5 text-sm font-medium text-heading">

                      {getCategoryName(complaint)}

                    </td>

                    {/* Description */}

                    <td className="px-6 py-5">

                      <p
                        className="max-w-56 truncate text-sm text-muted"
                        title={complaint.description ?? ""}
                      >

                        {complaint.description ?? "Unavailable"}

                      </p>

                    </td>

                    {/* Location */}

                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2 text-sm text-muted">

                        <MapPin
                          size={16}
                          className="shrink-0"
                        />

                        {complaint.location ?? "Unavailable"}

                      </div>

                    </td>

                    {/* Date */}

                    <td className="px-6 py-5 text-sm text-muted">

                      {formatDate(complaint.createdAt)}

                    </td>

                    {/* Status */}

                    <td className="px-6 py-5">

                      <StatusBadge status={complaint.status} />

                    </td>

                    {/* View Details */}

                    <td className="px-6 py-5">

                      {complaint.id != null ? (

                        <Link
                          to={`/student/complaints/${encodeURIComponent(complaint.id)}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
                        >

                          View Details

                          <ArrowRight size={16} />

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

export default MyComplaints;
