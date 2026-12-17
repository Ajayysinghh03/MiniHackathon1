
import { ChartNoAxesColumn } from "lucide-react";

// Color configuration for different statistics
const colorConfig = {
  blue: {
    icon: "bg-blue-100 text-secondary",
    border: "border-l-secondary",
  },

  amber: {
    icon: "bg-amber-100 text-amber-700",
    border: "border-l-pending",
  },

  purple: {
    icon: "bg-violet-100 text-in-progress",
    border: "border-l-in-progress",
  },

  green: {
    icon: "bg-green-100 text-resolved",
    border: "border-l-resolved",
  },

  red: {
    icon: "bg-red-100 text-error",
    border: "border-l-error",
  },

  slate: {
    icon: "bg-slate-100 text-slate-600",
    border: "border-l-slate-500",
  },
};

function StatCard({
  title,
  value,
  icon: Icon = ChartNoAxesColumn,
  color = "blue",
  description,
  loading = false,
}) {
  // Select the appropriate color configuration
  const config = Object.hasOwn(colorConfig, color)
    ? colorConfig[color]
    : colorConfig.blue;

  // Validate the actual numerical value
  const hasValidValue =
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0;

  // Format actual backend value
  const displayValue = hasValidValue
    ? value.toLocaleString("en-IN")
    : "—";

  return (
    <div
      aria-busy={loading}
      className={`bg-white rounded-2xl border border-slate-200 border-l-4 ${config.border} p-6 shadow-sm hover:shadow-md transition-shadow`}
    >

      {/* ================= CARD HEADER ================= */}

      <div className="flex items-center justify-between gap-4 mb-5">

        {/* Statistics Title */}
        <h3 className="text-sm font-medium text-muted">
          {title}
        </h3>

        {/* Statistics Icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${config.icon}`}
        >
          <Icon
            size={25}
            aria-hidden="true"
          />
        </div>

      </div>

      {/* ================= STATISTICS VALUE ================= */}

      {loading ? (

        <div
          role="status"
          className="space-y-3 animate-pulse"
        >

          <div className="h-9 w-20 bg-slate-200 rounded-lg" />

          <div className="h-3 w-32 max-w-full bg-slate-100 rounded" />

          <span className="sr-only">
            Loading {title}
          </span>

        </div>

      ) : (

        <div>

          {/* Actual Value */}
          <p className="text-3xl font-bold text-heading tracking-tight">
            {displayValue}
          </p>

          {/* Description */}
          {description && (
            <p className="text-xs text-muted mt-3 leading-relaxed">
              {description}
            </p>
          )}

          {/* Missing Data Message */}
          {!hasValidValue && (
            <p className="text-xs text-muted mt-2">
              Data unavailable
            </p>
          )}

        </div>

      )}

    </div>
  );
}

export default StatCard;
