
import { useEffect, useState } from "react";
import { Users, Search, RefreshCw, Trash2, Pencil, X, Save } from "lucide-react";
import toast from "react-hot-toast";

import {
  getStaff,
  updateStaff,
  deleteStaff,
  getStaffErrorMessage,
} from "../../services/staffService";

import Loader from "../../components/Loader";

const inputClass =
  "w-full border border-slate-300 rounded-xl px-4 py-3 text-sm outline-none focus:border-secondary";

function ManageStaff() {
  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [editingStaff, setEditingStaff] = useState(null);
  const [saving, setSaving] = useState(false);

  const refresh = () => setRefreshKey((key) => key + 1);

  // Fetch maintenance staff
  useEffect(() => {
    const controller = new AbortController();

    const fetchStaff = async () => {
      setLoading(true);
      setError("");
      setStaff(null);

      try {
        const response = await getStaff(controller.signal);

        if (
          !Array.isArray(response) ||
          !response.every((member) => member && member.id != null)
        ) {
          throw new Error("Unexpected staff response format.");
        }

        if (!controller.signal.aborted) {
          setStaff(response);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(getStaffErrorMessage(error));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchStaff();
    return () => controller.abort();
  }, [refreshKey]);

  // Update staff
  const handleUpdate = async (event) => {
    event.preventDefault();

    if (saving || !editingStaff) return;

    const name = editingStaff.name.trim();
    const email = editingStaff.email.trim();

    if (!name || !email) {
      toast.error("Please complete all fields.");
      return;
    }

    setSaving(true);

    try {
      await updateStaff(editingStaff.id, { name, email });

      toast.success("Staff details updated successfully.");
      setEditingStaff(null);
      refresh();
    } catch (error) {
      toast.error(getStaffErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  // Delete staff
  const handleDelete = async (member) => {
    if (saving) return;

    if (!window.confirm(`Delete ${member.name ?? "this staff member"}?`)) {
      return;
    }

    setSaving(true);

    try {
      await deleteStaff(member.id);
      toast.success("Staff member deleted successfully.");
      refresh();
    } catch (error) {
      toast.error(getStaffErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  // Search staff
  const filteredStaff = staff?.filter((member) =>
    [member.id, member.name, member.email].some((value) =>
      String(value ?? "")
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    )
  );

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-heading">
            Manage Staff
          </h1>
          <p className="text-sm text-muted mt-2">
            View and manage maintenance staff members.
          </p>
        </div>

        <button
          onClick={refresh}
          disabled={loading || saving}
          className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="relative bg-white rounded-xl">
        <Search
          size={19}
          className="absolute left-4 top-3.5 text-muted"
        />

        <input
          type="search"
          aria-label="Search maintenance staff"
          placeholder="Search by name, email or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={`${inputClass} pl-12`}
        />
      </div>

      {/* Staff Table */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b flex items-center gap-3">
          <Users className="text-primary" />

          <h2 className="font-bold text-heading">
            Maintenance Staff
          </h2>

          {!loading && !error && staff && (
            <span className="ml-auto text-sm text-muted">
              {filteredStaff.length} staff members
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Fetching maintenance staff..." />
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
        ) : !filteredStaff?.length ? (
          <p className="p-12 text-center text-muted">
            {search.trim()
              ? "No matching staff members found."
              : "No maintenance staff registered yet."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-muted">
                <tr>
                  {["Staff ID", "Name", "Email", "Role", "Actions"].map(
                    (heading) => (
                      <th key={heading} className="p-4">
                        {heading}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStaff.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50">

                    <td className="p-4 font-semibold text-primary">
                      #{member.id}
                    </td>

                    <td className="p-4 font-medium">
                      {member.name ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      {member.email ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      {member.role ?? "Unavailable"}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <button
                          disabled={saving}
                          aria-label={`Edit staff ${member.id}`}
                          onClick={() =>
                            setEditingStaff({
                              id: member.id,
                              name: member.name ?? "",
                              email: member.email ?? "",
                            })
                          }
                          className="p-2 bg-blue-50 text-secondary rounded-lg disabled:opacity-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          disabled={saving}
                          aria-label={`Delete staff ${member.id}`}
                          onClick={() => handleDelete(member)}
                          className="p-2 bg-red-50 text-error rounded-lg disabled:opacity-50"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </section>

      {/* Edit Staff Modal */}
      {editingStaff && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <form
            onSubmit={handleUpdate}
            role="dialog"
            aria-modal="true"
            aria-labelledby="editStaffTitle"
            className="bg-white rounded-2xl p-6 w-full max-w-md space-y-5 shadow-xl"
          >

            <div className="flex items-center justify-between">
              <h2 id="editStaffTitle" className="text-xl font-bold text-heading">
                Edit Staff Details
              </h2>

              <button
                type="button"
                aria-label="Close"
                disabled={saving}
                onClick={() => setEditingStaff(null)}
              >
                <X size={23} />
              </button>
            </div>

            <div>
              <label htmlFor="staffName" className="block text-sm font-medium mb-2">
                Full Name
              </label>

              <input
                id="staffName"
                required
                disabled={saving}
                value={editingStaff.name}
                onChange={(e) =>
                  setEditingStaff({
                    ...editingStaff,
                    name: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="staffEmail" className="block text-sm font-medium mb-2">
                Email Address
              </label>

              <input
                id="staffEmail"
                type="email"
                required
                disabled={saving}
                value={editingStaff.email}
                onChange={(e) =>
                  setEditingStaff({
                    ...editingStaff,
                    email: e.target.value,
                  })
                }
                className={inputClass}
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => setEditingStaff(null)}
                className="border border-slate-300 px-5 py-3 rounded-xl"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}

export default ManageStaff;
