// Defines shared backend interfaces for mock records and API responses.
export type TaskStatus = "COMPLETE" | "PENDING" | "IN_PROGRESS";
export type UrgencyLevel = "HIGH" | "MEDIUM" | "LOW";

export interface RawStudent {
  id: string;
  name: string;
  email: string;
  grade: number;
  gpa: number;
  counselorId: string;
  enrollmentStatus: string;
}

export interface RawTask {
  id: string;
  studentId: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface RawMessage {
  id: string;
  studentId: string;
  from: string;
  subject: string;
  preview: string;
  read: boolean;
  receivedAt: string;
}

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

export interface Message {
  id: string;
  studentId: string;
  from: string;
  subject: string;
  preview: string;
  read: boolean;
  receivedAt: string;
}

export interface ActionCenterResponse {
  student: Student;
  tasks: Task[];
  unreadMessageCount: number;
  urgencyLevel: UrgencyLevel;
}

export interface MockData {
  students: RawStudent[];
  tasks: RawTask[];
  messages: RawMessage[];
}
