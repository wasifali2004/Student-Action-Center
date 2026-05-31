// Centralizes all HTTP calls from the frontend to the backend API.
import type { ActionCenterResponse, StudentSummary, Task, TaskStatus } from "../types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

interface ApiErrorPayload {
  error?: string;
}

async function readError(response: Response): Promise<string> {
  const payload = (await response.json().catch(() => ({}))) as ApiErrorPayload;
  return payload.error ?? `Request failed with status ${response.status}`;
}

export async function getActionCenter(studentId: string): Promise<ActionCenterResponse> {
  const response = await fetch(`${API_BASE_URL}/students/${studentId}/action-center`);

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return response.json() as Promise<ActionCenterResponse>;
}

export async function getStudents(): Promise<StudentSummary[]> {
  const response = await fetch(`${API_BASE_URL}/students`);

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return response.json() as Promise<StudentSummary[]>;
}

export async function updateTaskStatus(taskId: string, status: TaskStatus): Promise<Task> {
  const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  if (!response.ok) {
    throw new Error(await readError(response));
  }

  return response.json() as Promise<Task>;
}
