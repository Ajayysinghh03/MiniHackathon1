
import api from "./api";

// Centralized complaint endpoint
const COMPLAINT_ENDPOINT = "/complaints";

// ================= VALIDATE COMPLAINT ID =================

const validateComplaintId = (id) => {
  if (
    id === null ||
    id === undefined ||
    String(id).trim() === ""
  ) {
    throw new Error("Complaint ID is required.");
  }

  return encodeURIComponent(String(id));
};

// ================= SUBMIT COMPLAINT =================

export const createComplaint = async (complaintData) => {

  const response = await api.post(
    COMPLAINT_ENDPOINT,
    complaintData
  );

  return response.data;
};

// ================= FETCH COMPLAINTS =================

export const getComplaints = async (
  filters = {},
  signal
) => {

  const response = await api.get(
    COMPLAINT_ENDPOINT,
    {
      params: filters,
      signal,
    }
  );

  return response.data;
};

// ================= FETCH COMPLAINT BY ID =================

export const getComplaintById = async (
  complaintId,
  signal
) => {

  const id = validateComplaintId(complaintId);

  const response = await api.get(
    `${COMPLAINT_ENDPOINT}/${id}`,
    { signal }
  );

  return response.data;
};

// ================= UPDATE COMPLAINT STATUS =================

export const updateComplaintStatus = async (
  complaintId,
  statusData
) => {

  const id = validateComplaintId(complaintId);

  const response = await api.put(
    `${COMPLAINT_ENDPOINT}/${id}/status`,
    statusData
  );

  return response.data;
};

// ================= FETCH DASHBOARD STATISTICS =================

export const getDashboardStats = async (signal) => {

  const response = await api.get(
    `${COMPLAINT_ENDPOINT}/dashboard`,
    { signal }
  );

  return response.data;
};

// ================= ASSIGN MAINTENANCE STAFF =================

export const assignComplaint = async (
  complaintId,
  assignmentData
) => {

  const id = validateComplaintId(complaintId);

  const response = await api.put(
    `${COMPLAINT_ENDPOINT}/${id}/assign`,
    assignmentData
  );

  return response.data;
};

// ================= COMPLAINT ERROR HANDLING =================

export const getComplaintErrorMessage = (error) => {

  const status = error.response?.status;

  const message = error.response?.data?.message;

  // Use actual backend error message when available
  if (
    typeof message === "string" &&
    message.trim()
  ) {
    return message;
  }

  switch (status) {

    case 400:
      return "Invalid complaint details. Please check your inputs.";

    case 401:
      return "Authentication is required. Please log in again.";

    case 403:
      return "You do not have permission to perform this action.";

    case 404:
      return "The requested complaint or service was not found.";

    case 409:
      return "This operation conflicts with the current complaint state.";

    case 422:
      return "The submitted complaint details could not be processed.";

    case 429:
      return "Too many requests. Please try again later.";

    case 500:
      return "Server error. Please try again later.";

    case 503:
      return "The service is temporarily unavailable.";

    default:

      if (error.request && !error.response) {
        return "Unable to connect to the backend server.";
      }

      return (
        error.message ||
        "An unexpected error occurred."
      );
  }
};
