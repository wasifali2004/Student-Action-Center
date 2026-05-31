<!-- Documents the HTTP API contract for the action center. -->
# API Contract

## GET `/students`

Success `200`:

```ts
Array<{
  id: string;
  name: string;
  grade: number;
  urgencyLevel: "HIGH" | "MEDIUM" | "LOW";
}>
```

## GET `/students/:id/action-center`

Params: `id: string`

Success `200`:

```ts
{
  student: { id: string; name: string; grade: number; counselor: string };
  tasks: Array<{
    id: string;
    studentId: string;
    title: string;
    description: string;
    status: "COMPLETE" | "PENDING" | "IN_PROGRESS";
    priority: "HIGH" | "MEDIUM" | "LOW";
    dueDate: string;
    createdAt: string;
    updatedAt: string;
  }>;
  unreadMessageCount: number;
  urgencyLevel: "HIGH" | "MEDIUM" | "LOW";
}
```

Error `404`:

```json
{ "error": "Student not found" }
```

## PATCH `/tasks/:taskId/status`

Params: `taskId: string`

Body:

```json
{ "status": "COMPLETE" }
```

Valid statuses: `"COMPLETE"`, `"PENDING"`, `"IN_PROGRESS"`.

Success `200`:

```ts
{
  id: string;
  studentId: string;
  title: string;
  description: string;
  status: "COMPLETE" | "PENDING" | "IN_PROGRESS";
  priority: "HIGH" | "MEDIUM" | "LOW";
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}
```

Error `400`:

```json
{ "error": "Invalid status" }
```

Error `404`:

```json
{ "error": "Task not found" }
```
