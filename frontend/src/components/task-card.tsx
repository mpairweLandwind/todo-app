import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Pencil, Trash2, GripVertical } from "lucide-react"
import { useTasks } from "@/contexts/task-context"
import type { Task } from "@/types/task"
import { TaskDialog } from "./task-dialog"

interface TaskCardProps {
  task: Task
  isDragging?: boolean
}

export function TaskCard({ task, isDragging }: TaskCardProps) {
  const { deleteTask, updateTask } = useTasks()
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsDeleting(true)
    await deleteTask(task.id)
  }

  const handleStatusChange = async (e: React.MouseEvent) => {
    e.stopPropagation()
    const statusOrder = ["todo", "in-progress", "completed"] as const
    const currentIndex = statusOrder.indexOf(task.status)
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length]
    await updateTask(task.id, { status: nextStatus })
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsEditOpen(true)
  }

  const priorityColors: Record<"low" | "medium" | "high", string> = {
    low: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    medium: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    high: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  }

  const statusColors: Record<"todo" | "in-progress" | "completed", string> = {
    todo: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    "in-progress": "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
    completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  }

  return (
    <>
      <Card
        className={`p-4 transition-all hover:shadow-md ${
          isDragging ? "opacity-50 rotate-2 scale-105 shadow-xl" : ""
        } ${task.status === "completed" ? "opacity-75" : ""}`}
      >
        <div className="flex items-start gap-3">
          <div className="cursor-grab active:cursor-grabbing mt-1 text-muted-foreground hover:text-foreground transition-colors">
            <GripVertical className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3
                className={`font-semibold text-lg leading-tight ${
                  task.status === "completed" ? "line-through text-muted-foreground" : ""
                }`}
              >
                {task.title}
              </h3>
              <div className="flex gap-1 shrink-0">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleEdit}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {task.description && (
              <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{task.description}</p>
            )}

            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                className={`${statusColors[task.status]} cursor-pointer`}
                variant="secondary"
                onClick={handleStatusChange}
              >
                {task.status.replace("-", " ")}
              </Badge>
              <Badge className={priorityColors[task.priority]} variant="secondary">
                {task.priority}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      <TaskDialog open={isEditOpen} onOpenChange={setIsEditOpen} task={task} mode="edit" />
    </>
  )
}
