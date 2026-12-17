import StaffDashboard from "./pages/staff/StaffDashboard";
import AssignedComplaints from "./pages/staff/AssignedComplaints";import AdminDashboard from "./pages/admin/AdminDashboard";

import ManageComplaints from "./pages/admin/ManageComplaints";
import ManageStaff from "./pages/admin/ManageStaff";
import ManageCategories from "./pages/admin/ManageCategories";

import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./routes/protectedRoute";

import StudentDashboard from "./pages/student/StudentDashboard";
import SubmitComplaint from "./pages/student/SubmitComplaint";
import MyComplaints from "./pages/student/MyComplaints";
import ComplaintDetails from "./pages/student/ComplaintDetails";

import "./App.css";

// Public pages layout
function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route element={<PublicLayout />}>

        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />

        <Route path="/login/:role" element={<Login />} />
        <Route path="/register/:role" element={<Register />} />

        <Route
          path="/login"
          element={<Navigate to="/login/student" replace />}
        />

        <Route
          path="/register"
          element={<Navigate to="/register/student" replace />}
        />

        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />

      </Route>

      {/* Protected Student Routes */}
      <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>

        <Route path="/student" element={<DashboardLayout />}>

          <Route
            index
            element={<Navigate to="dashboard" replace />}
          />

          <Route
            path="dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="submit-complaint"
            element={<SubmitComplaint />}
          />

          <Route
            path="complaints"
            element={<MyComplaints />}
          />

          <Route
            path="complaints/:id"
            element={<ComplaintDetails />}
          />

        </Route>

      </Route>

      {/* Protected Admin Routes */}
<Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>

  <Route path="/admin" element={<DashboardLayout />}>

    <Route
      index
      element={<Navigate to="dashboard" replace />}
    />

    <Route
      path="dashboard"
      element={<AdminDashboard />}
    />

    <Route
      path="complaints"
      element={<ManageComplaints />}
    />

    <Route
      path="staff"
      element={<ManageStaff />}
    />

    <Route
      path="categories"
      element={<ManageCategories />}
    />

  </Route>

</Route>

{/* Protected Staff Routes */}
<Route element={<ProtectedRoute allowedRoles={["STAFF"]} />}>

  <Route path="/staff" element={<DashboardLayout />}>

    <Route index element={<Navigate to="dashboard" replace />} />

    <Route path="dashboard" element={<StaffDashboard />} />

    <Route path="complaints" element={<AssignedComplaints />} />

  </Route>

</Route>

    </Routes>
  );
}

export default App;
