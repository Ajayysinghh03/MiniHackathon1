
import { useEffect, useState } from "react";
import { Search, RefreshCw, ClipboardList, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

import {
  getComplaints,
  assignComplaint,
  updateComplaintStatus,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import { getStaff } from "../../services/staffService";
import Loader from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";

const statuses = ["PENDING", "IN_PROGRESS", "RESOLVED"];

const inputClass =
  "border border-slate-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary disabled:opacity-50";

function ManageComplaints() {
  const [complaints, setComplaints] = useState(null);
  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [staffError, setStaffError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [updating, setUpdating] = useState(false);

  // Fetch complaints and maintenance staff
  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError("");
      setStaffError("");
      setComplaints(null);
      setStaff(null);

      const [complaintResult, staffResult] =
        await Promise.allSettled([
          getComplaints({}, controller.signal),
          getStaff(controller.signal),
        ]);

      if (controller.signal.aborted) return;

      if (
        complaintResult.status === "fulfilled" &&
        Array.isArray(complaintResult.value) &&
        complaintResult.value.every(
          (item) => item && item.id != null
        )
      ) {
        setComplaints(complaintResult.value);
      } else {
        setError(
          complaintResult.status === "rejected"
            ? getComplaintErrorMessage(complaintResult.reason)
            : "Unexpected complaint response format."
        );
      }

      if (
        staffResult.status === "fulfilled" &&
        Array.isArray(staffResult.value) &&
        staffResult.value.every(
          (item) => item && item.id != null &&
            typeof item.name === "string"
        )
      ) {
        setStaff(staffResult.value);
      } else {
        setStaffError("Unable to retrieve maintenance staff.");
      }

      setLoading(false);
    };

    fetchData();
    return () => controller.abort();
  }, [refreshKey]);

  const refresh = () => setRefreshKey((key) => key + 1);

  // Assign maintenance staff
  const handleAssign = async (complaintId, staffId) => {
    const selectedStaff = staff?.find(
      (member) => String(member.id) === staffId
    );

    if (!selectedStaff || updating) return;

    setUpdating(true);

    try {
      await assignComplaint(complaintId, {
        staffId: selectedStaff.id,
      });

      toast.success("Maintenance staff assigned successfully.");
      refresh();
    } catch (error) {
      toast.error(getComplaintErrorMessage(error));
    } finally {
      setUpdating(false);
    }
  };

  // Update complaint status
  const handleStatusUpdate = async (id, status) => {
    if (!statuses.includes(status) || updating) return;

    setUpdating(true);

    try {
      await updateComplaintStatus(id, { status });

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

  // Search and filter complaints
  const filteredComplaints = complaints?.filter((complaint) => {
    const matchesSearch = [
      complaint.id,
      getCategory(complaint),
      complaint.description,
      complaint.location,
      complaint.student?.name,
      complaint.studentName,
    ].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    );

    return (
      matchesSearch &&
      (!statusFilter || complaint.status === statusFilter)
    );
  });

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-heading">
            Manage Complaints
          </h1>
          <p className="text-sm text-muted mt-2">
            Review, assign and update campus complaints.
          </p>
        </div>

        <button
          onClick={refresh}
          disabled={loading || updating}
          className="flex items-center gap-2 bg-primary text-white px-4 py-3 rounded-xl disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap gap-4">

        <div className="relative flex-1 min-w-52">
          <Search
            size={18}
            className="absolute left-3 top-3 text-muted"
          />

          <input
            type="search"
            aria-label="Search complaints"
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`${inputClass} w-full pl-10`}
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={inputClass}
        >
          <option value="">All Statuses</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {status.replaceAll("_", " ")}
            </option>
          ))}
        </select>

      </div>

      {staffError && (
        <p role="alert" className="bg-amber-50 text-amber-700 border border-amber-200 rounded-xl p-4 text-sm">
          {staffError} Staff assignment is currently unavailable.
        </p>
      )}

      {/* Complaints Table */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <ClipboardList className="text-primary" />

          <h2 className="font-bold text-heading">
            Campus Complaints
          </h2>

          {complaints && !loading && (
            <span className="ml-auto text-sm text-muted">
              {filteredComplaints.length} complaints
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Fetching campus complaints..." />
        ) : error ? (
          <div role="alert" className="p-10 text-center text-error">
            <AlertCircle className="mx-auto mb-3" size={32} />
            <p>{error}</p>

            <button
              onClick={refresh}
              className="mt-4 text-secondary font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : !filteredComplaints?.length ? (
          <p className="text-center text-muted p-12">
            No matching complaints found.
          </p>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-muted">
                <tr>
                  {[
                    "ID",
                    "Student",
                    "Category",
                    "Description",
                    "Location",
                    "Status",
                    "Assign Staff",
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
                      {complaint.student?.name ??
                        complaint.studentName ??
                        "Unavailable"}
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

                    {/* Assign Staff */}
                    <td className="p-4">

                      <select
                        aria-label={`Assign staff to complaint ${complaint.id}`}
                        value={String(
                          complaint.assignedStaff?.id ??
                          complaint.assignedStaffId ??
                          ""
                        )}
                        disabled={updating || loading || !staff?.length}
                        onChange={(e) =>
                          handleAssign(complaint.id, e.target.value)
                        }
                        className={`${inputClass} min-w-40`}
                      >

                        <option value="" disabled>
                          {!staff?.length
                            ? "No staff available"
                            : "Select Staff"}
                        </option>

                        {staff?.map((member) => (
                          <option
                            key={member.id}
                            value={String(member.id)}
                          >
                            {member.name}
                          </option>
                        ))}

                      </select>

                    </td>

                    {/* Update Status */}
                    <td className="p-4">

                      <select
                        aria-label={`Update status of complaint ${complaint.id}`}
                        value={complaint.status ?? ""}
                        disabled={updating || loading}
                        onChange={(e) =>
                          handleStatusUpdate(
                            complaint.id,
                            e.target.value
                          )
                        }
                        className={`${inputClass} min-w-36`}
                      >

                        {!statuses.includes(complaint.status) && (
                          <option value={complaint.status ?? ""} disabled>
                            Unknown Status
                          </option>
                        )}

                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {status.replaceAll("_", " ")}
                          </option>
                        ))}

                      </select>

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

export default ManageComplaints;
