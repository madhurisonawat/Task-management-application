import { useState } from "react";
import { Task } from "../types";

type Props = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
};

export default function TaskItem({ task, onToggle, onDelete, onUpdateTitle }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function saveEdit() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onUpdateTitle(task.id, trimmed);
    setIsEditing(false);
  }

  return (
    <li className={`task-item ${task.completed ? "completed" : ""}`} aria-live="polite">
      <label className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark ${task.title} as ${task.completed ? "incomplete" : "completed"}`}
        />
      </label>

      <div className="task-body">
        {isEditing ? (
          <div className="edit-row">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveEdit();
                if (e.key === "Escape") {
                  setIsEditing(false);
                  setDraft(task.title);
                }
              }}
              className="edit-input"
            />
            <button className="btn small" onClick={saveEdit} aria-label="Save edit">Save</button>
            <button
              className="btn small ghost"
              onClick={() => {
                setIsEditing(false);
                setDraft(task.title);
              }}
              aria-label="Cancel edit"
            >
              Cancel
            </button>
          </div>
        ) : (
          <>
            <div className="task-title" onDoubleClick={() => setIsEditing(true)}>
              {task.title}
            </div>
            <div className="task-meta">
              <small>{new Date(task.createdAt).toLocaleString()}</small>
            </div>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button className="btn small ghost" onClick={() => setIsEditing(true)} aria-label="Edit task">✏️</button>
          <button className="btn small danger" onClick={() => onDelete(task.id)} aria-label="Delete task">🗑️</button>
        </div>
      )}
    </li>
  );
}
