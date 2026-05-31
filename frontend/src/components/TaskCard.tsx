// Renders one task row and persists status changes through the API client.
import { useState } from "react";
import { updateTaskStatus } from "../api/client";
import type { Task, TaskStatus } from "../types";
import UrgencyBadge from "./UrgencyBadge";

interface TaskCardProps {
  task: Task;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
}

const statusOptions: TaskStatus[] = ["PENDING", "IN_PROGRESS", "COMPLETE"];

function isPastDue(date: string): boolean {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
  const dueDate = new Date(`${date}T00:00:00`).getTime();
  return dueDate < todayStart;
}

function TaskCard({ task, onStatusChange }: TaskCardProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isComplete = task.status === "COMPLETE";

  const handleStatusChange = async (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = event.target.value as TaskStatus;
    setIsSaving(true);
    setError(null);
    try {
      const updatedTask = await updateTaskStatus(task.id, newStatus);
      onStatusChange(task.id, updatedTask.status);
    } catch (currentError) {
      const message = currentError instanceof Error ? currentError.message : "Unable to update task.";
      setError(message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <article className={`task-card${isComplete ? " task-card--complete" : ""}`}>
      <div className="task-card__topline">
        <h3>{task.title}</h3>
        <time className={isPastDue(task.dueDate) ? "due-date due-date--past" : "due-date"}>{task.dueDate}</time>
      </div>
      <p>{task.description}</p>
      <div className="task-card__controls">
        <UrgencyBadge level={task.priority} />
        <label>
          <span className="visually-hidden">Task status</span>
          <select value={task.status} onChange={handleStatusChange} disabled={isSaving}>
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error ? <p className="task-error">{error}</p> : null}
    </article>
  );
}

export default TaskCard;
