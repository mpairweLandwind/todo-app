export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskDTO {
  title: string;
  description?: string | null;
  status?: "todo" | "in-progress" | "completed";
  priority?: "low" | "medium" | "high";
}

export interface UpdateTaskDTO {
  title?: string;
  description?: string | null;
  status?: "todo" | "in-progress" | "completed";
  priority?: "low" | "medium" | "high";
  order?: number;
}

export interface TaskQuery {
  status?: string;
  priority?: string;
  search?: string;
}
