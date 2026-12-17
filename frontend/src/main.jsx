
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { AuthProvider } from "./context/AuthContext";

import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(

  <StrictMode>

    <BrowserRouter>

      <AuthProvider>

        <App />

        {/* Global Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,

            style: {
              background: "#FFFFFF",
              color: "#0F172A",
              borderRadius: "12px",
              padding: "14px 18px",
              fontSize: "14px",
            },

            success: {
              iconTheme: {
                primary: "#16A34A",
                secondary: "#FFFFFF",
              },
            },

            error: {
              iconTheme: {
                primary: "#DC2626",
                secondary: "#FFFFFF",
              },
            },
          }}
        />

      </AuthProvider>

    </BrowserRouter>

  </StrictMode>

);
