import express, { type Request, type Response } from "express";
import * as taskController from "../controllers/task.controller";

const router = express.Router();

// GET /api/tasks - Get all tasks with optional filters
router.get("/", async (req: Request, res: Response) => {
  try {
    const { status, priority, search } = req.query;

    const tasks = await taskController.getAllTasks({
      status: status as string | undefined,
      priority: priority as string | undefined,
      search: search as string | undefined,
    });

    res.json({ success: true, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch tasks" });
  }
});

// GET /api/tasks/:id - Get a single task by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: "Invalid task ID" });
    }

    const task = await taskController.getTaskById(id);

    if (!task) {
      return res.status(404).json({ success: false, error: "Task not found" });
    }

    return res.json({ success: true, data: task });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to fetch task" });
  }
});

// POST /api/tasks - Create a new task
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, description, status, priority } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ success: false, error: "Title is required" });
    }

    const task = await taskController.createTask({
      title,
      description,
      status,
      priority,
    });

    return res.status(201).json({ success: true, data: task });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to create task" });
  }
});

// PUT /api/tasks/:id - Update a task
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: "Invalid task ID" });
    }

    const task = await taskController.updateTask(id, req.body);

    if (!task) {
      return res.status(404).json({ success: false, error: "Task not found" });
    }

    return res.json({ success: true, data: task });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to update task" });
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ success: false, error: "Invalid task ID" });
    }

    const success = await taskController.deleteTask(id);

    if (!success) {
      return res.status(404).json({ success: false, error: "Task not found" });
    }

    return res.json({ success: true, message: "Task deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to delete task" });
  }
});

// POST /api/tasks/reorder - Reorder tasks
router.post("/reorder", async (req: Request, res: Response) => {
  try {
    const { taskIds } = req.body;

    if (!Array.isArray(taskIds)) {
      return res
        .status(400)
        .json({ success: false, error: "taskIds must be an array" });
    }

    const tasks = await taskController.reorderTasks(taskIds.map(Number));
    return res.json({ success: true, data: tasks });
  } catch (error) {
    return res.status(500).json({ success: false, error: "Failed to reorder tasks" });
  }
});

export default router;
