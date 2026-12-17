
import { LoaderCircle } from "lucide-react";

function Loader({
  message = "Loading...",
  fullScreen = false,
  size = "md",
}) {
  const sizes = {
    sm: 24,
    md: 40,
    lg: 56,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen
          ? "min-h-screen bg-background"
          : "min-h-[200px] py-10"
      }`}
    >

      {/* Animated Loading Icon */}
      <div className="relative flex items-center justify-center">

        <div className="absolute w-20 h-20 bg-blue-100 rounded-full animate-pulse" />

        <LoaderCircle
          size={sizes[size] ?? sizes.md}
          className="relative text-primary animate-spin"
          aria-hidden="true"
        />

      </div>

      {/* Loading Message */}
      <p className="text-muted font-medium text-sm mt-3">
        {message}
      </p>

      <p className="text-xs text-muted">
        Please wait a moment.
      </p>

    </div>
  );
}

export default Loader;
