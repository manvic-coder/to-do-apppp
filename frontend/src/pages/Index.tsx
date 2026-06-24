import { useState, useEffect } from "react";
import { API_URL } from "@/config";
import { Plus, Trash2, CheckCircle2, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  created_at: string;
}

export default function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/api/tasks`);
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (error) {
      toast.error("Failed to fetch tasks");
    } finally {
      setIsLoading(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const res = await fetch(`${API_URL}/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTaskTitle.trim() }),
      });
      if (res.ok) {
        const newTask = await res.json();
        setTasks([newTask, ...tasks]);
        setNewTaskTitle("");
        toast.success("Task added");
      }
    } catch (error) {
      toast.error("Failed to add task");
    }
  };

  const toggleTask = async (id: string, completed: boolean) => {
    try {
      const res = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (res.ok) {
        const updatedTask = await res.json();
        setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      }
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setTasks(tasks.filter(t => t.id !== id));
        toast.success("Task deleted");
      }
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="min-h-screen bg-background py-16 px-4 md:px-8 selection:bg-primary/20">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Focus</h1>
          <p className="text-muted-foreground text-lg">What do you need to get done today?</p>
        </header>

        <Card className="border-none shadow-elegant bg-card/50 backdrop-blur-xl mb-8 animate-slide-in">
          <CardContent className="p-2">
            <form onSubmit={addTask} className="flex items-center gap-2">
              <Input
                placeholder="Add a new task..."
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="border-none bg-transparent shadow-none focus-visible:ring-0 text-lg py-6 px-4"
              />
              <Button type="submit" size="icon" className="rounded-xl h-12 w-12 shrink-0 transition-spring hover:scale-105 shadow-glow gradient-primary text-primary-foreground" disabled={!newTaskTitle.trim()}>
                <Plus className="h-6 w-6" />
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {isLoading ? (
            <div className="text-center text-muted-foreground py-8">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="text-center text-muted-foreground py-16 animate-fade-in border-2 border-dashed border-border rounded-2xl">
              <p>No tasks yet. You're all caught up!</p>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div 
                key={task.id} 
                className="group flex items-center justify-between p-5 bg-card rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-smooth animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4 flex-1">
                  <button 
                    onClick={() => toggleTask(task.id, task.completed)}
                    className="text-muted-foreground hover:text-primary transition-colors focus:outline-none"
                  >
                    {task.completed ? (
                      <CheckCircle2 className="h-7 w-7 text-primary" />
                    ) : (
                      <Circle className="h-7 w-7" />
                    )}
                  </button>
                  <span className={`text-lg transition-all duration-300 ${task.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                    {task.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all p-2 rounded-lg hover:bg-destructive/10 focus:opacity-100"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}