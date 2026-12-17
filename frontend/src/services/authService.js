import api from "./api";

// Role-based registration endpoints
const registrationEndpoints = {
  STUDENT: "/students/register",
  ADMIN: "/admins/register",
  STAFF: "/staff/register",
};

// Role-based dashboard routes
const dashboardRoutes = {
  STUDENT: "/student/dashboard",
  ADMIN: "/admin/dashboard",
  STAFF: "/staff/dashboard",
};

// Validate role
export const isValidRole = (role) => {
  return Object.hasOwn(registrationEndpoints, role);
};

// Register user according to role
export const registerUser = async (role, userData) => {
  if (!isValidRole(role)) {
    throw new Error("Invalid user role.");
  }

  const response = await api.post(
    registrationEndpoints[role],
    userData
  );

  return response.data;
};

// Student registration
// Retained for compatibility with existing Register.jsx
export const registerStudent = async (studentData) => {
  return registerUser("STUDENT", studentData);
};

// Login user
export const loginUser = async (credentials) => {
  const response = await api.post(
    "/users/login",
    credentials
  );

  return response.data;
};

// Get dashboard route according to authenticated role
export const getDashboardRoute = (role) => {
  if (!isValidRole(role)) {
    throw new Error("Invalid authenticated user role.");
  }

  return dashboardRoutes[role];
};

// Extract backend error message
export const getAuthErrorMessage = (error) => {
  const status = error.response?.status;
  const message = error.response?.data?.message;

  if (typeof message === "string" && message.trim()) {
    return message;
  }

  switch (status) {
    case 400:
      return "Invalid details. Please check your inputs.";

    case 401:
      return "Authentication failed. Please check your credentials.";

    case 403:
      return "You are not authorized to perform this action.";

    case 404:
      return "The requested authentication service is unavailable.";

    case 409:
      return "An account with these details already exists.";

    case 429:
      return "Too many attempts. Please try again later.";

    case 500:
      return "Server error. Please try again later.";

    default:
      if (error.request && !error.response) {
        return "Unable to connect to the server.";
      }

      return error.message || "Something went wrong.";
  }
};
