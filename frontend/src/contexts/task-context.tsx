import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Task, CreateTaskDTO, UpdateTaskDTO } from "../types/task";
import { API_ENDPOINTS } from "../lib/api";

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  fetchTasks: (filters?: { status?: string; priority?: string; search?: string }) => Promise<void>;
  createTask: (data: CreateTaskDTO) => Promise<Task | null>;
  updateTask: (id: number, data: UpdateTaskDTO) => Promise<Task | null>;
  deleteTask: (id: number) => Promise<boolean>;
  reorderTasks: (taskIds: number[]) => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (filters?: { status?: string; priority?: string; search?: string }) => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (filters?.status) params.append("status", filters.status);
      if (filters?.priority) params.append("priority", filters.priority);
      if (filters?.search) params.append("search", filters.search);

      const response = await fetch(`${API_ENDPOINTS.tasks}?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setTasks(data.data);
      } else {
        setError(data.error || "Failed to fetch tasks");
      }
    } catch (err) {
      setError("Network error occurred");
      console.error("Fetch tasks error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(async (data: CreateTaskDTO): Promise<Task | null> => {
    setError(null);

    try {
      const response = await fetch(API_ENDPOINTS.tasks, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prev) => [...prev, result.data]);
        return result.data;
      } else {
        setError(result.error || "Failed to create task");
        return null;
      }
    } catch (err) {
      setError("Network error occurred");
      console.error("Create task error:", err);
      return null;
    }
  }, []);

  const updateTask = useCallback(async (id: number, data: UpdateTaskDTO): Promise<Task | null> => {
    setError(null);

    try {
      const response = await fetch(API_ENDPOINTS.taskById(id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prev) => prev.map((task) => (task.id === id ? result.data : task)));
        return result.data;
      } else {
        setError(result.error || "Failed to update task");
        return null;
      }
    } catch (err) {
      setError("Network error occurred");
      console.error("Update task error:", err);
      return null;
    }
  }, []);

  const deleteTask = useCallback(async (id: number): Promise<boolean> => {
    setError(null);

    try {
      const response = await fetch(API_ENDPOINTS.taskById(id), {
        method: "DELETE",
      });

      const result = await response.json();

      if (result.success) {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        return true;
      } else {
        setError(result.error || "Failed to delete task");
        return false;
      }
    } catch (err) {
      setError("Network error occurred");
      console.error("Delete task error:", err);
      return false;
    }
  }, []);

  const reorderTasks = useCallback(async (taskIds: number[]) => {
    setError(null);

    try {
      const response = await fetch(API_ENDPOINTS.reorderTasks, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskIds }),
      });

      const result = await response.json();

      if (result.success) {
        setTasks(result.data);
      } else {
        setError(result.error || "Failed to reorder tasks");
      }
    } catch (err) {
      setError("Network error occurred");
      console.error("Reorder tasks error:", err);
    }
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        reorderTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }
  return context;
}
