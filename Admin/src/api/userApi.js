import api from "./axios";

// Auth endpoints
export const loginRequest = async ({ username, password }) => {
  const response = await api.post("/admin/login", { username, password });
  return response.data;
};

export const logoutRequest = async () => {
  const response = await api.post("/admin/logout");
  return response.data;
};

// Users endpoints
export const getUsersRequest = async (params = {}) => {
  const { page = 1, limit = 10, search = '' } = params;
  const queryParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
    ...(search && { search })
  });

  const response = await api.get(`/auth/users?${queryParams}`);
  return response.data;
};

export const deleteUserRequest = async (userId) => {
  const response = await api.delete(`/auth/users/${userId}`);
  return response.data;
};