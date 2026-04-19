import apiHandler from "../network/apiHandler";

// Get all users
export const getUsersApi = () => apiHandler.get("/users");

// Get user by id
export const getUserByIdApi = (id) => apiHandler.get(`/users/${id}`);

// Update role (admin only)
export const updateUserRoleApi = (id, role) =>
	apiHandler.patch(`/users/${id}/role`, { role });
