import { useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import "./App.css";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { Task } from "./types";

type Filter = "all" | "completed" | "incomplete";

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tm_tasks_v1", []);
  const [filter, setFilter] = useLocalStorage<Filter>("tm_filter_v1", "all");

  function addTask(title: string) {
    const newTask: Task = {
      id: uuidv4(),
      title,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function updateTitle(id: string, title: string) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, title } : t)));
  }

  function clearCompleted() {
    setTasks(tasks.filter((t) => !t.completed));
  }

  const filtered = useMemo(() => {
    switch (filter) {
      case "completed":
        return tasks.filter((t) => t.completed);
      case "incomplete":
        return tasks.filter((t) => !t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app">
      <header className="header">
        <h1>Task Management App</h1>
        <div className="header-right">Tasks: {tasks.length} · Done: {completedCount}</div>
      </header>

      <main className="container">
        <AddTaskForm onAdd={addTask} />

        <div className="controls">
          <div className="filters">
            <button className={`filter ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
            <button className={`filter ${filter === "incomplete" ? "active" : ""}`} onClick={() => setFilter("incomplete")}>Incomplete</button>
            <button className={`filter ${filter === "completed" ? "active" : ""}`} onClick={() => setFilter("completed")}>Completed</button>
          </div>

          <div className="actions">
            <button className="btn ghost" onClick={clearCompleted} disabled={completedCount === 0}>Clear completed</button>
            <button
              className="btn ghost"
              onClick={() => {
                // quick demo demo tasks reset
                if (window.confirm("Replace current tasks with a small demo set?")) {
                  setTasks([
                    { id: uuidv4(), title: "Buy groceries", completed: false, createdAt: Date.now() - 1000 * 60 * 60 },
                    { id: uuidv4(), title: "Make dinner", completed: true, createdAt: Date.now() - 1000 * 60 * 60 * 24 },
                    { id: uuidv4(), title: "Read a chapter", completed: false, createdAt: Date.now() - 1000 * 60 },
                  ]);
                }
              }}
            >
              Demo
            </button>
          </div>
        </div>

        <TaskList tasks={filtered} onDelete={deleteTask} onToggle={toggleTask} onUpdateTitle={updateTitle} />
      </main>

      <footer className="footer">Double-click a task title to edit it. Press Enter to save, Esc to cancel.</footer>
    </div>
  );
}
