const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const API_ENDPOINTS = {
  tasks: `${API_URL}/api/tasks`,
  taskById: (id: number) => `${API_URL}/api/tasks/${id}`,
  reorderTasks: `${API_URL}/api/tasks/reorder`,
};
