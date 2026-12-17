
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FilePlus,
  Layers,
  MapPin,
  MessageSquare,
  Send,
  ArrowLeft,
  AlertCircle,
  LoaderCircle,
  RefreshCw,
  Info,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  getCategories,
  getCategoryErrorMessage,
} from "../../services/categoryService";

import {
  createComplaint,
  getComplaintErrorMessage,
} from "../../services/complaintService";

function SubmitComplaint() {

  const navigate = useNavigate();

  const [categories, setCategories] = useState(null);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoryError, setCategoryError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    categoryId: "",
    location: "",
    description: "",
  });

  // ================= FETCH CATEGORIES =================

  useEffect(() => {

    const controller = new AbortController();

    const fetchCategories = async () => {

      setCategoriesLoading(true);
      setCategoryError("");
      setCategories(null);

      try {

        const response = await getCategories(
          controller.signal
        );

        if (
          !Array.isArray(response) ||
          !response.every(
            (category) =>
              category &&
              category.id != null &&
              typeof category.name === "string" &&
              category.name.trim()
          )
        ) {
          throw new Error(
            "Unexpected category response format."
          );
        }

        if (!controller.signal.aborted) {
          setCategories(response);
        }

      } catch (error) {

        if (!controller.signal.aborted) {
          setCategoryError(
            getCategoryErrorMessage(error)
          );
        }

      } finally {

        if (!controller.signal.aborted) {
          setCategoriesLoading(false);
        }

      }
    };

    fetchCategories();

    return () => controller.abort();

  }, [refreshKey]);

  // ================= INPUT HANDLING =================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  // ================= SUBMIT COMPLAINT =================

  const handleSubmit = async (event) => {

    event.preventDefault();
    setError("");

    if (submitting || categoriesLoading || categoryError) {
      return;
    }

    if (
      !formData.categoryId ||
      !formData.location.trim() ||
      !formData.description.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    // Verify selected category against actual backend data
    const selectedCategory = categories?.find(
      (category) =>
        String(category.id) === formData.categoryId
    );

    if (!selectedCategory) {
      setError("Please select a valid complaint category.");
      return;
    }

    setSubmitting(true);

    try {

      // Send actual complaint data to backend
      await createComplaint({
        categoryId: selectedCategory.id,
        location: formData.location.trim(),
        description: formData.description.trim(),
      });

      toast.success("Complaint submitted successfully!");

      navigate("/student/complaints", {
        replace: true,
      });

    } catch (error) {

      setError(getComplaintErrorMessage(error));

    } finally {

      setSubmitting(false);

    }
  };

  const inputClass =
    "w-full border border-slate-300 rounded-xl py-3.5 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-200 focus:border-secondary transition-all disabled:bg-slate-100 disabled:cursor-not-allowed";

  // ================= PAGE INTERFACE =================

  return (
    <div className="max-w-5xl mx-auto space-y-7">

      {/* Back Link */}

      <Link
        to="/student/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

      {/* Page Heading */}

      <div>

        <h1 className="text-3xl font-bold text-heading">
          Submit a Complaint
        </h1>

        <p className="text-muted text-sm mt-2">
          Report a campus issue and help us improve your
          campus experience.
        </p>

      </div>

      {/* Complaint Form Card */}

      <section className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

        <div className="p-6 sm:p-8 border-b border-slate-200 flex items-center gap-4">

          <div className="w-14 h-14 bg-blue-100 text-primary rounded-xl flex items-center justify-center shrink-0">
            <FilePlus size={28} />
          </div>

          <div>

            <h2 className="text-xl font-bold text-heading">
              Complaint Information
            </h2>

            <p className="text-sm text-muted mt-1">
              Provide accurate details about your issue.
            </p>

          </div>

        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 space-y-7"
        >

          {/* Submission Error */}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 bg-red-50 border border-red-200 text-error rounded-xl p-4"
            >
              <AlertCircle size={21} className="shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Complaint Category */}

          <div>

            <label
              htmlFor="categoryId"
              className="block text-sm font-semibold text-heading mb-2"
            >
              Complaint Category
              <span className="text-error"> *</span>
            </label>

            <div className="relative">

              <Layers
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />

              <select
                id="categoryId"
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                required
                disabled={
                  categoriesLoading ||
                  submitting ||
                  Boolean(categoryError) ||
                  !categories?.length
                }
                className={inputClass}
              >

                <option value="">
                  {categoriesLoading
                    ? "Loading categories..."
                    : "Select a category"}
                </option>

                {categories?.map((category) => (
                  <option
                    key={category.id}
                    value={String(category.id)}
                  >
                    {category.name}
                  </option>
                ))}

              </select>

            </div>

            {/* Category Loading */}

            {categoriesLoading && (
              <div className="flex items-center gap-2 text-xs text-muted mt-3">
                <LoaderCircle
                  size={15}
                  className="animate-spin"
                />
                Fetching available categories...
              </div>
            )}

            {/* Category Error */}

            {categoryError && (
              <div
                role="alert"
                className="mt-3 bg-red-50 border border-red-200 rounded-xl p-4"
              >

                <p className="text-sm text-error">
                  {categoryError}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setFormData((previous) => ({
                      ...previous,
                      categoryId: "",
                    }));
                    setRefreshKey((previous) => previous + 1);
                  }}
                  className="inline-flex items-center gap-2 text-sm text-error font-semibold mt-3 hover:underline"
                >
                  <RefreshCw size={16} />
                  Retry
                </button>

              </div>
            )}

            {/* Empty Categories */}

            {!categoriesLoading &&
              !categoryError &&
              categories?.length === 0 && (

                <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg p-3 mt-3">
                  No complaint categories are currently
                  available. Please contact the administrator.
                </p>

              )}

          </div>

          {/* Complaint Location */}

          <div>

            <label
              htmlFor="location"
              className="block text-sm font-semibold text-heading mb-2"
            >
              Issue Location
              <span className="text-error"> *</span>
            </label>

            <div className="relative">

              <MapPin
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="Enter the exact location of the issue"
                required
                disabled={submitting}
                className={inputClass}
              />

            </div>

            <p className="text-xs text-muted mt-2">
              Mention the building, floor or room number
              wherever applicable.
            </p>

          </div>

          {/* Complaint Description */}

          <div>

            <label
              htmlFor="description"
              className="block text-sm font-semibold text-heading mb-2"
            >
              Complaint Description
              <span className="text-error"> *</span>
            </label>

            <div className="relative">

              <MessageSquare
                size={20}
                className="absolute left-4 top-4 text-muted"
              />

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the issue in detail..."
                rows={6}
                required
                disabled={submitting}
                className={`${inputClass} resize-y min-h-40`}
              />

            </div>

            <p className="text-xs text-muted mt-2">
              Clearly describe the problem so the maintenance
              team can understand and resolve it.
            </p>

          </div>

          {/* Information Box */}

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-start gap-3">

            <Info
              size={21}
              className="text-primary shrink-0"
            />

            <div>

              <h3 className="text-sm font-semibold text-primary">
                What happens after submission?
              </h3>

              <p className="text-xs text-blue-800 leading-relaxed mt-1">
                Your complaint will be submitted for review.
                You can track its progress using the unique
                complaint ID generated by the system.
              </p>

            </div>

          </div>

          {/* Form Actions */}

          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-5 border-t border-slate-200">

            <button
              type="button"
              onClick={() =>
                navigate("/student/dashboard")
              }
              disabled={submitting}
              className="px-6 py-3 border border-slate-300 rounded-xl text-sm font-semibold text-heading hover:bg-slate-50 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                submitting ||
                categoriesLoading ||
                Boolean(categoryError) ||
                !categories?.length
              }
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-3 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {submitting ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="animate-spin"
                  />
                  Submitting Complaint...
                </>
              ) : (
                <>
                  <Send size={19} />
                  Submit Complaint
                </>
              )}

            </button>

          </div>

        </form>

      </section>

    </div>
  );
}

export default SubmitComplaint;
