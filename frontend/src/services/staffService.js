
import api from "./api";

const STAFF_ENDPOINT = "/staff";

// Fetch all maintenance staff
export const getStaff = async (signal) => {
  const response = await api.get(STAFF_ENDPOINT, { signal });
  return response.data;
};

// Fetch staff member by ID
export const getStaffById = async (id, signal) => {
  const response = await api.get(
    `${STAFF_ENDPOINT}/${encodeURIComponent(id)}`,
    { signal }
  );
  return response.data;
};

// Update staff information
export const updateStaff = async (id, staffData) => {
  const response = await api.put(
    `${STAFF_ENDPOINT}/${encodeURIComponent(id)}`,
    staffData
  );
  return response.data;
};

// Delete staff member
export const deleteStaff = async (id) => {
  const response = await api.delete(
    `${STAFF_ENDPOINT}/${encodeURIComponent(id)}`
  );
  return response.data;
};

// Handle API errors
export const getStaffErrorMessage = (error) => {
  return (
    error.response?.data?.message ||
    error.message ||
    "Unable to complete the staff operation."
  );
};
