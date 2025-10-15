import type { Task, CreateTaskDTO, UpdateTaskDTO, TaskQuery } from "../models/task.model";
import { prisma } from "../config/database";

export async function getAllTasks(query?: TaskQuery): Promise<Task[]> {
  const where: any = {};

  if (query?.status && query.status !== "all") {
    where.status = query.status;
  }

  if (query?.priority && query.priority !== "all") {
    where.priority = query.priority;
  }

  if (query?.search) {
    where.OR = [
      { title: { contains: query.search, mode: "insensitive" } },
      { description: { contains: query.search, mode: "insensitive" } },
    ];
  }

  const tasks = await prisma.task.findMany({
    where,
    orderBy: { order: "asc" },
  });

  return tasks as Task[];
}

export async function getTaskById(id: number): Promise<Task | null> {
  const task = await prisma.task.findUnique({
    where: { id },
  });

  return task as Task | null;
}

export async function createTask(data: CreateTaskDTO): Promise<Task> {
  const maxOrder = await prisma.task.aggregate({
    _max: { order: true },
  });

  const newTask = await prisma.task.create({
    data: {
      title: data.title,
      description: data.description || null,
      status: data.status || "todo",
      priority: data.priority || "medium",
      order: (maxOrder._max.order ?? -1) + 1,
    },
  });

  return newTask as Task;
}

export async function updateTask(
  id: number,
  data: UpdateTaskDTO
): Promise<Task | null> {
  try {
    const updatedTask = await prisma.task.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    return updatedTask as Task;
  } catch (error) {
    return null;
  }
}

export async function deleteTask(id: number): Promise<boolean> {
  try {
    await prisma.task.delete({
      where: { id },
    });

    const remainingTasks = await prisma.task.findMany({
      orderBy: { order: "asc" },
    });

    await Promise.all(
      remainingTasks.map((task, index) =>
        prisma.task.update({
          where: { id: task.id },
          data: { order: index },
        })
      )
    );

    return true;
  } catch (error) {
    return false;
  }
}

export async function reorderTasks(taskIds: number[]): Promise<Task[]> {
  await Promise.all(
    taskIds.map((id, index) =>
      prisma.task.update({
        where: { id },
        data: { order: index, updatedAt: new Date() },
      })
    )
  );

  const tasks = await prisma.task.findMany({
    orderBy: { order: "asc" },
  });

  return tasks as Task[];
}
