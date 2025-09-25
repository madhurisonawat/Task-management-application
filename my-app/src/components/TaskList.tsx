import { Task } from "../types";
import TaskItem from "./TaskItem";

type Props = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateTitle: (id: string, title: string) => void;
};

export default function TaskList({ tasks, onToggle, onDelete, onUpdateTitle }: Props) {
  if (tasks.length === 0) {
    return <div className="empty">No tasks yet — add one!</div>;
  }

  return (
    <ul className="task-list">
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onDelete={onDelete}
          onToggle={onToggle}
          onUpdateTitle={onUpdateTitle}
        />
      ))}
    </ul>
  );
}
