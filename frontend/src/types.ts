// Mirrors the backend API types used by the React frontend.
export type TaskStatus = "COMPLETE" | "PENDING" | "IN_PROGRESS";
export type UrgencyLevel = "HIGH" | "MEDIUM" | "LOW";

export interface Student {
  id: string;
  name: string;
  grade: number;
  counselor: string;
}

export interface StudentSummary {
  id: string;
  name: string;
  grade: number;
  urgencyLevel: UrgencyLevel;
}

export interface Task {
  id: string;
  studentId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: UrgencyLevel;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface ActionCenterResponse {
  student: Student;
  tasks: Task[];
  unreadMessageCount: number;
  urgencyLevel: UrgencyLevel;
}
