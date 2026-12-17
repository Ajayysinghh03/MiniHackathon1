
import { useEffect, useState } from "react";
import { Search, RefreshCw, ClipboardList } from "lucide-react";
import toast from "react-hot-toast";

import {
  getComplaints,
  updateComplaintStatus,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import Loader from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";

const transitions = {
  PENDING: ["IN_PROGRESS"],
  IN_PROGRESS: ["RESOLVED"],
  RESOLVED: [],
};

function AssignedComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [updating, setUpdating] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((key) => key + 1);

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

  // Update complaint status
  const handleUpdate = async (complaint, status) => {
    if (
      updating ||
      !transitions[complaint.status]?.includes(status)
    ) return;

    setUpdating(true);

    try {
      await updateComplaintStatus(complaint.id, { status });

      toast.success("Complaint status updated successfully.");
      refresh();
    } catch (error) {
      toast.error(getComplaintErrorMessage(error));
    } finally {
      setUpdating(false);
    }
  };

  const getCategory = (complaint) =>
    complaint.category?.name ??
    complaint.categoryName ??
    (typeof complaint.category === "string"
      ? complaint.category
      : "Unavailable");

  // Search and filter
  const filteredComplaints = complaints?.filter((complaint) => {
    const matchesSearch = [
      complaint.id,
      getCategory(complaint),
      complaint.location,
      complaint.description,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    return matchesSearch &&
      (!statusFilter || complaint.status === statusFilter);
  });

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-heading">
            Assigned Complaints
          </h1>

          <p className="text-sm text-muted mt-2">
            View assigned issues and update their progress.
          </p>
        </div>

        <button
          onClick={refresh}
          disabled={loading || updating}
          className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap gap-4">

        <div className="relative flex-1 min-w-52">
          <Search
            size={18}
            className="absolute left-4 top-3.5 text-muted"
          />

          <input
            type="search"
            aria-label="Search assigned complaints"
            placeholder="Search assigned complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-slate-300 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-300 rounded-xl px-4 py-3 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="PENDING">Pending</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
        </select>

      </div>

      {/* Complaints Table */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <ClipboardList className="text-primary" />

          <h2 className="font-bold text-heading">
            My Assigned Tasks
          </h2>

          {!loading && !error && complaints && (
            <span className="ml-auto text-sm text-muted">
              {filteredComplaints.length} complaints
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Fetching assigned complaints..." />
        ) : error ? (
          <div role="alert" className="p-10 text-center text-error">
            <p>{error}</p>

            <button
              onClick={refresh}
              className="mt-3 text-secondary font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : !filteredComplaints?.length ? (
          <p className="p-12 text-center text-muted">
            No matching assigned complaints found.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-muted">
                <tr>
                  {[
                    "ID",
                    "Category",
                    "Description",
                    "Location",
                    "Status",
                    "Update Status",
                  ].map((heading) => (
                    <th key={heading} className="p-4 whitespace-nowrap">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredComplaints.map((complaint) => (
                  <tr key={complaint.id} className="hover:bg-slate-50">

                    <td className="p-4 font-semibold text-primary">
                      #{complaint.id}
                    </td>

                    <td className="p-4">
                      {getCategory(complaint)}
                    </td>

                    <td className="p-4 min-w-48 whitespace-pre-wrap break-words">
                      {complaint.description ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      {complaint.location ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      <StatusBadge status={complaint.status} />
                    </td>

                    <td className="p-4">

                      {complaint.status === "RESOLVED" ? (
                        <span className="text-sm font-medium text-resolved">
                          Completed
                        </span>
                      ) : transitions[complaint.status]?.length ? (
                        <select
                          aria-label={`Update complaint ${complaint.id}`}
                          value=""
                          disabled={updating || loading}
                          onChange={(e) =>
                            handleUpdate(complaint, e.target.value)
                          }
                          className="border border-slate-300 rounded-lg px-3 py-2 min-w-40 disabled:opacity-50"
                        >
                          <option value="" disabled>
                            Update Status
                          </option>

                          {transitions[complaint.status].map((status) => (
                            <option key={status} value={status}>
                              {status.replaceAll("_", " ")}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="text-muted">
                          Status unavailable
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

export default AssignedComplaints;
