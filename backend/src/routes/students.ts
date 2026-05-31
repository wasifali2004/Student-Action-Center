// Handles student action center reads for the Express API.
import { Router } from "express";
import { mockData } from "../data/mockData";
import type {
  ActionCenterResponse,
  RawStudent,
  RawTask,
  Student,
  StudentSummary,
  Task,
  TaskStatus,
  UrgencyLevel,
} from "../types";

const router = Router();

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

function toApiTask(task: RawTask): Task {
  return {
    ...task,
    status: statusByMockValue[task.status] ?? "PENDING",
    priority: urgencyByMockPriority[task.priority] ?? "LOW",
  };
}

function toApiStudent(student: RawStudent): Student {
  return {
    id: student.id,
    name: student.name,
    grade: student.grade,
    counselor: student.counselorId,
  };
}

function computeUrgency(tasks: Task[]): UrgencyLevel {
  if (tasks.some((task) => task.priority === "HIGH")) {
    return "HIGH";
  }
  if (tasks.some((task) => task.priority === "MEDIUM")) {
    return "MEDIUM";
  }
  return "LOW";
}

router.get("/students", (_req, res) => {
  const students: StudentSummary[] = mockData.students.map((student) => {
    const tasks = mockData.tasks.filter((task) => task.studentId === student.id).map(toApiTask);

    return {
      id: student.id,
      name: student.name,
      grade: student.grade,
      urgencyLevel: computeUrgency(tasks),
    };
  });

  res.json(students);
});

router.get("/students/:id/action-center", (req, res) => {
  const student = mockData.students.find((item) => item.id === req.params.id);

  if (!student) {
    res.status(404).json({ error: "Student not found" });
    return;
  }

  const tasks = mockData.tasks.filter((task) => task.studentId === student.id).map(toApiTask);
  const unreadMessageCount = mockData.messages.filter((message) => {
    return message.studentId === student.id && !message.read;
  }).length;
  const response: ActionCenterResponse = {
    student: toApiStudent(student),
    tasks,
    unreadMessageCount,
    urgencyLevel: computeUrgency(tasks),
  };

  res.json(response);
});

export default router;
