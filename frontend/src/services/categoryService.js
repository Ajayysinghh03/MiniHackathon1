
import api from "./api";

// Centralized category endpoint
const CATEGORY_ENDPOINT = "/categories";

// ================= VALIDATE CATEGORY ID =================

const validateCategoryId = (id) => {

  if (
    id === null ||
    id === undefined ||
    String(id).trim() === ""
  ) {
    throw new Error("Category ID is required.");
  }

  return encodeURIComponent(String(id));
};

// ================= FETCH ALL CATEGORIES =================

export const getCategories = async (signal) => {

  const response = await api.get(
    CATEGORY_ENDPOINT,
    { signal }
  );

  return response.data;
};

// ================= FETCH CATEGORY BY ID =================

export const getCategoryById = async (
  categoryId,
  signal
) => {

  const id = validateCategoryId(categoryId);

  const response = await api.get(
    `${CATEGORY_ENDPOINT}/${id}`,
    { signal }
  );

  return response.data;
};

// ================= CREATE CATEGORY =================

export const createCategory = async (categoryData) => {

  const response = await api.post(
    CATEGORY_ENDPOINT,
    categoryData
  );

  return response.data;
};

// ================= UPDATE CATEGORY =================

export const updateCategory = async (
  categoryId,
  categoryData
) => {

  const id = validateCategoryId(categoryId);

  const response = await api.put(
    `${CATEGORY_ENDPOINT}/${id}`,
    categoryData
  );

  return response.data;
};

// ================= DELETE CATEGORY =================

export const deleteCategory = async (categoryId) => {

  const id = validateCategoryId(categoryId);

  const response = await api.delete(
    `${CATEGORY_ENDPOINT}/${id}`
  );

  return response.data;
};

// ================= CATEGORY ERROR HANDLING =================

export const getCategoryErrorMessage = (error) => {

  const status = error.response?.status;

  const message = error.response?.data?.message;

  // Return actual backend error message
  if (
    typeof message === "string" &&
    message.trim()
  ) {
    return message;
  }

  switch (status) {

    case 400:
      return "Invalid category details.";

    case 401:
      return "Authentication is required. Please log in again.";

    case 403:
      return "You do not have permission to manage categories.";

    case 404:
      return "The requested category or service was not found.";

    case 409:
      return "The category conflicts with existing records or is currently in use.";

    case 422:
      return "The category details could not be processed.";

    case 429:
      return "Too many requests. Please try again later.";

    case 500:
      return "Server error. Please try again later.";

    case 503:
      return "The category service is temporarily unavailable.";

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
