import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useTasks } from "@/contexts/task-context";
import { TaskList } from "@/components/task-list";
import { TaskFilters } from "@/components/task-filters";
import { TaskStats } from "@/components/task-stats";
import { TaskDialog } from "@/components/task-dialog";

export default function App() {
  const { fetchTasks, loading } = useTasks();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              To-Do Management
            </h1>
            <Button onClick={() => setIsCreateOpen(true)} size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              New Task
            </Button>
          </div>
          <p className="text-muted-foreground text-lg">Organize your tasks with ease</p>
        </div>

        {/* Stats */}
        <div className="mb-8">
          <TaskStats />
        </div>

        {/* Filters */}
        <div className="mb-6">
          <TaskFilters />
        </div>

        {/* Task List */}
        <div className="mb-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" />
              <p className="mt-4 text-muted-foreground">Loading tasks...</p>
            </div>
          ) : (
            <TaskList />
          )}
        </div>
      </div>

      <TaskDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} mode="create" />
    </div>
  );
}
