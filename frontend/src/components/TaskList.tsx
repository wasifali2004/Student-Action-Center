// Renders the task collection with incomplete work listed first.
import TaskCard from "./TaskCard";
import type { Task, TaskStatus } from "../types";

interface TaskListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
}

function TaskList({ tasks, onStatusChange }: TaskListProps) {
  const sortedTasks = [...tasks].sort((left, right) => {
    const leftComplete = left.status === "COMPLETE";
    const rightComplete = right.status === "COMPLETE";
    return Number(leftComplete) - Number(rightComplete) || left.dueDate.localeCompare(right.dueDate);
  });

  return (
    <section className="tasks-section" aria-labelledby="tasks-title">
      <div className="section-heading">
        <h2 id="tasks-title">Action Tasks</h2>
        <span className="mono muted">{tasks.length} OPEN RECORDS</span>
      </div>
      <div className="task-list">
        {sortedTasks.map((task) => (
          <TaskCard key={task.id} task={task} onStatusChange={onStatusChange} />
        ))}
      </div>
    </section>
  );
}

export default TaskList;
