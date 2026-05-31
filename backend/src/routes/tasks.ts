// Handles task status updates for the Express API.
import { Router } from "express";
import { mockData } from "../data/mockData";
import type { RawTask, Task, TaskStatus, UrgencyLevel } from "../types";

const router = Router();
const validStatuses: TaskStatus[] = ["COMPLETE", "PENDING", "IN_PROGRESS"];

const mockStatusByApiStatus: Record<TaskStatus, string> = {
  COMPLETE: "completed",
  PENDING: "todo",
  IN_PROGRESS: "in_progress",
};

const statusByMockValue: Record<string, TaskStatus> = {
  completed: "COMPLETE",
  in_progress: "IN_PROGRESS",
  todo: "PENDING",
};

const urgencyByMockPriority: Record<string, UrgencyLevel> = {
  urgent: "HIGH",
  high: "HIGH",
  medium: "MEDIUM",
  low: "LOW",
};

function isTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === "string" && validStatuses.includes(value as TaskStatus);
}

function toApiTask(task: RawTask): Task {
  return {
    ...task,
    status: statusByMockValue[task.status] ?? "PENDING",
    priority: urgencyByMockPriority[task.priority] ?? "LOW",
  };
}

router.patch("/tasks/:taskId/status", (req, res) => {
  const status = req.body?.status;

  if (!isTaskStatus(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }

  const task = mockData.tasks.find((item) => item.id === req.params.taskId);

  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }

  task.status = mockStatusByApiStatus[status];
  res.json(toApiTask(task));
});

export default router;
