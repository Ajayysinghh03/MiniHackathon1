
import { useEffect, useState } from "react";
import { Layers, Plus, Pencil, Trash2, RefreshCw, X } from "lucide-react";
import toast from "react-hot-toast";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryErrorMessage,
} from "../../services/categoryService";

import Loader from "../../components/Loader";

function ManageCategories() {
  const [categories, setCategories] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [form, setForm] = useState(null);

  const refresh = () => setRefreshKey((key) => key + 1);

  // Fetch categories
  useEffect(() => {
    const controller = new AbortController();

    const fetchCategories = async () => {
      setLoading(true);
      setError("");
      setCategories(null);

      try {
        const data = await getCategories(controller.signal);

        if (
          !Array.isArray(data) ||
          !data.every((item) => item && item.id != null &&
            typeof item.name === "string")
        ) {
          throw new Error("Unexpected category response format.");
        }

        if (!controller.signal.aborted) {
          setCategories(data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(getCategoryErrorMessage(error));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCategories();
    return () => controller.abort();
  }, [refreshKey]);

  // Create or update category
  const handleSave = async (event) => {
    event.preventDefault();

    if (saving || !form?.name.trim()) return;

    setSaving(true);

    try {
      const data = { name: form.name.trim() };

      if (form.id != null) {
        await updateCategory(form.id, data);
        toast.success("Category updated successfully.");
      } else {
        await createCategory(data);
        toast.success("Category created successfully.");
      }

      setForm(null);
      refresh();
    } catch (error) {
      toast.error(getCategoryErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  // Delete category
  const handleDelete = async (category) => {
    if (saving || !window.confirm(`Delete "${category.name}"?`)) {
      return;
    }

    setSaving(true);

    try {
      await deleteCategory(category.id);
      toast.success("Category deleted successfully.");
      refresh();
    } catch (error) {
      toast.error(getCategoryErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-heading">
            Manage Categories
          </h1>

          <p className="text-sm text-muted mt-2">
            Create and manage campus complaint categories.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={refresh}
            disabled={loading || saving}
            className="border border-slate-300 bg-white rounded-xl px-4 py-3 disabled:opacity-50"
          >
            <RefreshCw
              size={20}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <button
            onClick={() => setForm({ id: null, name: "" })}
            disabled={saving || loading}
            className="flex items-center gap-2 bg-primary text-white px-5 py-3 rounded-xl disabled:opacity-50"
          >
            <Plus size={20} />
            Add Category
          </button>
        </div>
      </div>

      {/* Categories Table */}
      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-5 border-b border-slate-200 flex items-center gap-3">
          <Layers className="text-primary" />

          <h2 className="font-bold text-heading">
            Complaint Categories
          </h2>

          {categories && !loading && (
            <span className="ml-auto text-sm text-muted">
              {categories.length} categories
            </span>
          )}
        </div>

        {loading ? (
          <Loader message="Fetching categories..." />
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
        ) : !categories?.length ? (
          <p className="p-12 text-center text-muted">
            No complaint categories available.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-slate-50 text-muted">
                <tr>
                  <th className="p-4">Category ID</th>
                  <th className="p-4">Category Name</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {categories.map((category) => (
                  <tr key={category.id} className="hover:bg-slate-50">

                    <td className="p-4 font-semibold text-primary">
                      #{category.id}
                    </td>

                    <td className="p-4 font-medium">
                      {category.name}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-3">

                        <button
                          disabled={saving}
                          aria-label={`Edit ${category.name}`}
                          onClick={() => setForm({
                            id: category.id,
                            name: category.name,
                          })}
                          className="p-2 bg-blue-50 text-secondary rounded-lg disabled:opacity-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          disabled={saving}
                          aria-label={`Delete ${category.name}`}
                          onClick={() => handleDelete(category)}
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

      {/* Add / Edit Category Modal */}
      {form && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

          <form
            onSubmit={handleSave}
            role="dialog"
            aria-modal="true"
            aria-labelledby="categoryFormTitle"
            className="bg-white rounded-2xl p-6 w-full max-w-md space-y-5"
          >

            <div className="flex items-center justify-between">
              <h2 id="categoryFormTitle" className="text-xl font-bold text-heading">
                {form.id != null ? "Edit Category" : "Add Category"}
              </h2>

              <button
                type="button"
                aria-label="Close"
                disabled={saving}
                onClick={() => setForm(null)}
              >
                <X size={22} />
              </button>
            </div>

            <div>
              <label htmlFor="categoryName" className="block text-sm font-medium mb-2">
                Category Name
              </label>

              <input
                id="categoryName"
                type="text"
                required
                disabled={saving}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter category name"
                className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:border-secondary"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => setForm(null)}
                className="border border-slate-300 px-5 py-3 rounded-xl"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || !form.name.trim()}
                className="bg-primary text-white px-5 py-3 rounded-xl disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Category"}
              </button>
            </div>

          </form>
        </div>
      )}

    </div>
  );
}

export default ManageCategories;
