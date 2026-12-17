
import { Link, useNavigate } from "react-router-dom";

import {
  SearchX,
  Home,
  ArrowLeft,
} from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="min-h-[75vh] bg-background flex items-center justify-center px-6 py-16">

      <div className="max-w-xl w-full text-center">

        {/* Error Icon */}
        <div className="w-24 h-24 bg-blue-100 text-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
          <SearchX size={48} />
        </div>

        {/* Error Code */}
        <h1 className="text-8xl md:text-9xl font-bold text-primary mb-4">
          404
        </h1>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-heading mb-4">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-muted text-lg leading-relaxed mb-8">
          Sorry, the page you are looking for does not
          exist or may have been moved. Let's get you
          back to the right place.
        </p>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white font-semibold px-7 py-3 rounded-xl transition-colors"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-300 bg-white text-heading hover:bg-blue-50 font-semibold px-7 py-3 rounded-xl transition-colors"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>

        </div>

      </div>

    </main>
  );
}

export default NotFound;
