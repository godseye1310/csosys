import apiHandler from "../network/apiHandler";

// Get all tasks
export const getTasksApi = () => apiHandler.get("/tasks");

// Get single task
export const getTaskByIdApi = (id) => apiHandler.get(`/tasks/${id}`);

// Create task
export const createTaskApi = (data) => apiHandler.post("/tasks", data);

// Update task (title, description, dueDate)
export const updateTaskApi = (id, data) =>
	apiHandler.patch(`/tasks/${id}`, data);

// Update task status
export const updateTaskStatusApi = (id, status) =>
	apiHandler.patch(`/tasks/${id}/status`, { status });

// Assign task (FIXED)
export const assignTaskApi = (id, assignedTo) =>
	apiHandler.patch(`/tasks/${id}/assign`, { assignedTo });
