import api from "./axios";

// Login function (assuming your backend uses OAuth2 password flow)
export const loginUser = async (email, password) => {
  const formData = new URLSearchParams();
  formData.append("username", email);
  formData.append("password", password);
  const response = await api.post("/login", formData);
  return response.data;
};

// Get current authenticated user's details
export const getCurrentUser = async () => {
  const response = await api.get("/users/me");
  return response.data;
};

// Create new user
export const createUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

// Get all claims for current user
export const getClaims = async () => {
  const response = await api.get("/claims");
  return response.data;
};

// Submit new claim
export const submitClaim = async (claim) => {
  const response = await api.post("/claims", claim);
  return response.data;
};

// Get claim by ID
export const getClaimById = async (id) => {
  const response = await api.get(`/claims/${id}`);
  return response.data;
};

// Update claim by ID (user endpoint)
export const updateClaim = async (id, updateData) => {
  const response = await api.put(`/claims/${id}`, updateData);
  return response.data;
};

// Delete claim by ID
export const deleteClaim = async (id) => {
  const response = await api.delete(`/claims/${id}`);
  return response.data;
};
