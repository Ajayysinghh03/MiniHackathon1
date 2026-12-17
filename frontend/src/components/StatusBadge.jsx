
import {
  Clock,
  LoaderCircle,
  CheckCircle2,
  CircleHelp,
} from "lucide-react";

// Status-specific UI configuration
const statusConfig = {
  PENDING: {
    label: "Pending",
    icon: Clock,
    className:
      "bg-amber-100 text-amber-700 border-amber-200",
  },

  IN_PROGRESS: {
    label: "In Progress",
    icon: LoaderCircle,
    className:
      "bg-violet-100 text-in-progress border-violet-200",
  },

  RESOLVED: {
    label: "Resolved",
    icon: CheckCircle2,
    className:
      "bg-green-100 text-green-700 border-green-200",
  },
};

function StatusBadge({
  status,
  showIcon = true,
  size = "md",
}) {
  // Normalize status received from the backend
  const normalizedStatus =
    typeof status === "string"
      ? status.trim().toUpperCase().replace(/[\s-]+/g, "_")
      : "";

  // Select matching status configuration
  const config = Object.hasOwn(
    statusConfig,
    normalizedStatus
  )
    ? statusConfig[normalizedStatus]
    : {
        label: status?.trim?.() || "Status unavailable",
        icon: CircleHelp,
        className:
          "bg-slate-100 text-slate-600 border-slate-200",
      };

  const Icon = config.icon;

  // Badge size configuration
  const sizes = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const iconSizes = {
    sm: 12,
    md: 15,
    lg: 18,
  };

  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border font-medium whitespace-nowrap ${
        config.className
      } ${sizes[size] ?? sizes.md}`}
    >

      {/* Status Icon */}
      {showIcon && (
        <Icon
          size={iconSizes[size] ?? iconSizes.md}
          className="shrink-0"
          aria-hidden="true"
        />
      )}

      {/* Status Label */}
      <span>{config.label}</span>

    </span>
  );
}

export default StatusBadge;

