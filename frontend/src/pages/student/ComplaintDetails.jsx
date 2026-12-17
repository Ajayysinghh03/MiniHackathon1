
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  ClipboardList,
  MapPin,
  CalendarDays,
  Layers,
  MessageSquare,
  Clock,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  UserRound,
  Hash,
} from "lucide-react";

import {
  getComplaintById,
  getComplaintErrorMessage,
} from "../../services/complaintService";

import Loader from "../../components/Loader";
import StatusBadge from "../../components/StatusBadge";

// ================= HELPER FUNCTIONS =================

const formatDate = (date) => {
  if (!date) return "Unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Unavailable";
  }

  return parsedDate.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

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

// ================= STATUS CONFIGURATION =================

const statusSteps = [
  {
    status: "PENDING",
    title: "Pending",
    description: "Awaiting review or action.",
    icon: Clock,
  },
  {
    status: "IN_PROGRESS",
    title: "In Progress",
    description: "The issue is being addressed.",
    icon: LoaderCircle,
  },
  {
    status: "RESOLVED",
    title: "Resolved",
    description: "The issue has been marked as resolved.",
    icon: CheckCircle2,
  },
];

// ================= REUSABLE DETAIL FIELD =================

function DetailField({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">

      <div className="w-11 h-11 bg-blue-100 text-primary rounded-lg flex items-center justify-center shrink-0">
        <Icon size={22} />
      </div>

      <div className="min-w-0">

        <p className="text-xs font-medium text-muted mb-1">
          {label}
        </p>

        <p className="text-sm font-semibold text-heading break-words">
          {value ?? "Unavailable"}
        </p>

      </div>

    </div>
  );
}

// ================= COMPLAINT DETAILS =================

function ComplaintDetails() {

  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // ================= FETCH COMPLAINT =================

  useEffect(() => {

    const controller = new AbortController();

    const fetchComplaint = async () => {

      setLoading(true);
      setError("");
      setComplaint(null);

      try {

        const response = await getComplaintById(
          id,
          controller.signal
        );

        if (
          !response ||
          typeof response !== "object" ||
          Array.isArray(response) ||
          response.id == null ||
          String(response.id) !== String(id)
        ) {
          throw new Error(
            "Unexpected complaint response format."
          );
        }

        if (!controller.signal.aborted) {
          setComplaint(response);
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

    fetchComplaint();

    return () => controller.abort();

  }, [id, refreshKey]);

  // ================= REFRESH FUNCTION =================

  const handleRefresh = () => {
    setRefreshKey((previous) => previous + 1);
  };

  // ================= CURRENT STATUS =================

  const currentStatus = normalizeStatus(
    complaint?.status
  );

  const currentStepIndex = statusSteps.findIndex(
    (step) => step.status === currentStatus
  );

  // ================= ASSIGNED STAFF =================

  const assignedStaffName =
    complaint?.assignedStaff?.name ??
    complaint?.assignedStaffName;

  // ================= PAGE INTERFACE =================

  return (
    <div className="max-w-6xl mx-auto space-y-7">

      {/* Back Navigation */}

      <Link
        to="/student/complaints"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft size={18} />
        Back to My Complaints
      </Link>

      {/* Page Heading */}

      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-heading">
            Complaint Details
          </h1>

          <p className="text-sm text-muted mt-2">
            View complaint information and track its current status.
          </p>

        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={loading}
          className="inline-flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-5 py-3 text-sm font-medium text-heading hover:border-secondary hover:text-secondary transition-colors disabled:opacity-50"
        >

          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />

          Refresh Status

        </button>

      </div>

      {/* ================= LOADING STATE ================= */}

      {loading ? (

        <div className="bg-white border border-slate-200 rounded-2xl">
          <Loader message="Fetching complaint details..." />
        </div>

      ) : error ? (

        /* ================= ERROR STATE ================= */

        <div
          role="alert"
          className="bg-white border border-slate-200 rounded-2xl p-12 flex flex-col items-center text-center gap-4"
        >

          <div className="w-20 h-20 rounded-full bg-red-50 text-error flex items-center justify-center">
            <AlertCircle size={40} />
          </div>

          <h2 className="text-xl font-bold text-heading">
            Unable to load complaint
          </h2>

          <p className="text-sm text-error max-w-md">
            {error}
          </p>

          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl text-sm font-semibold hover:bg-secondary"
          >
            <RefreshCw size={18} />
            Try Again
          </button>

          <Link
            to="/student/complaints"
            className="text-sm font-medium text-secondary hover:underline"
          >
            Return to My Complaints
          </Link>

        </div>

      ) : complaint ? (

        <>

          {/* ================= COMPLAINT HEADER ================= */}

          <section className="relative overflow-hidden bg-linear-to-br from-primary to-secondary rounded-3xl p-7 sm:p-9 text-white shadow-lg">

            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full" />

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">

              <div className="flex items-center gap-5">

                <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                  <ClipboardList size={34} />
                </div>

                <div>

                  <p className="text-sm text-blue-200 mb-2">
                    Complaint ID
                  </p>

                  <h2 className="text-3xl font-bold break-all">
                    #{complaint.id}
                  </h2>

                  <p className="text-sm text-blue-100 mt-2">
                    {getCategoryName(complaint)}
                  </p>

                </div>

              </div>

              <StatusBadge
                status={complaint.status}
                size="lg"
              />

            </div>

          </section>

          {/* ================= COMPLAINT INFORMATION ================= */}

          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">

              <ClipboardList
                size={24}
                className="text-primary"
              />

              <h2 className="text-xl font-bold text-heading">
                Complaint Information
              </h2>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

              <DetailField
                icon={Hash}
                label="Complaint ID"
                value={complaint.id}
              />

              <DetailField
                icon={Layers}
                label="Complaint Category"
                value={getCategoryName(complaint)}
              />

              <DetailField
                icon={MapPin}
                label="Issue Location"
                value={complaint.location}
              />

              <DetailField
                icon={CalendarDays}
                label="Submitted On"
                value={formatDate(complaint.createdAt)}
              />

              <DetailField
                icon={RefreshCw}
                label="Last Updated"
                value={formatDate(complaint.updatedAt)}
              />

              <DetailField
                icon={UserRound}
                label="Assigned Maintenance Staff"
                value={
                  assignedStaffName ??
                  "Assignment information unavailable"
                }
              />

            </div>

            {/* Complaint Description */}

            <div className="mt-7">

              <div className="flex items-center gap-2 mb-3">

                <MessageSquare
                  size={20}
                  className="text-primary"
                />

                <h3 className="font-semibold text-heading">
                  Complaint Description
                </h3>

              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">

                <p className="text-sm text-heading leading-relaxed whitespace-pre-wrap break-words">

                  {complaint.description ??
                    "Description unavailable"}

                </p>

              </div>

            </div>

          </section>

          {/* ================= STATUS TRACKER ================= */}

          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

            <h2 className="text-xl font-bold text-heading">
              Complaint Progress
            </h2>

            <p className="text-sm text-muted mt-2 mb-8">
              Track the current stage of your complaint.
            </p>

            {currentStepIndex === -1 ? (

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center gap-3">

                <AlertCircle
                  size={23}
                  className="text-muted shrink-0"
                />

                <p className="text-sm text-muted">
                  The current complaint status could not
                  be mapped to the standard workflow.
                </p>

              </div>

            ) : (

              <div className="space-y-4">

                {statusSteps.map((step, index) => {

                  const Icon = step.icon;

                  const isCurrent =
                    index === currentStepIndex;

                  return (

                    <div
                      key={step.status}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`flex items-start gap-4 border rounded-xl p-5 ${
                        isCurrent
                          ? "bg-blue-50 border-blue-300"
                          : "bg-slate-50 border-slate-200"
                      }`}
                    >

                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                          isCurrent
                            ? "bg-primary text-white"
                            : "bg-slate-200 text-muted"
                        }`}
                      >

                        <Icon size={23} />

                      </div>

                      <div className="flex-1">

                        <h3 className="font-semibold text-heading">
                          {step.title}
                        </h3>

                        <p className="text-sm text-muted mt-1">
                          {step.description}
                        </p>

                      </div>

                      {isCurrent && (

                        <span className="text-xs font-semibold bg-blue-100 text-primary px-3 py-1.5 rounded-full">
                          Current Stage
                        </span>

                      )}

                    </div>

                  );

                })}

              </div>

            )}

          </section>

          {/* ================= RESOLUTION REMARKS ================= */}

          {typeof complaint.resolutionRemarks === "string" &&
            complaint.resolutionRemarks.trim() && (

              <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">

                <div className="flex items-center gap-3 mb-4">

                  <MessageSquare
                    size={23}
                    className="text-primary"
                  />

                  <h2 className="text-xl font-bold text-heading">
                    Resolution Remarks
                  </h2>

                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">

                  <p className="text-sm text-heading leading-relaxed whitespace-pre-wrap break-words">
                    {complaint.resolutionRemarks}
                  </p>

                </div>

              </section>

            )}

          {/* ================= BOTTOM NAVIGATION ================= */}

          <div className="flex flex-wrap justify-end gap-3">

            <Link
              to="/student/dashboard"
              className="border border-slate-300 bg-white text-heading px-5 py-3 rounded-xl text-sm font-semibold hover:bg-slate-50"
            >
              Go to Dashboard
            </Link>

            <Link
              to="/student/complaints"
              className="bg-primary text-white px-5 py-3 rounded-xl text-sm font-semibold hover:bg-secondary"
            >
              View All Complaints
            </Link>

          </div>

        </>

      ) : null}

    </div>
  );
}

export default ComplaintDetails;

