// Verifies the backend action center API endpoints with supertest.
import request from "supertest";
import { describe, expect, it } from "vitest";
import app from "../index";

describe("action center API", () => {
  it("returns the action center payload for a valid student", async () => {
    const response = await request(app).get("/students/stu_001/action-center").expect(200);

    expect(response.body).toMatchObject({
      student: {
        id: "stu_001",
        name: "Maya Patel",
        grade: 11,
        counselor: "csl_001",
      },
      unreadMessageCount: 2,
      urgencyLevel: "HIGH",
    });
    expect(Array.isArray(response.body.tasks)).toBe(true);
    expect(response.body.tasks.length).toBeGreaterThan(0);
  });

  it("returns 404 for a missing student", async () => {
    const response = await request(app).get("/students/invalid_id/action-center").expect(404);

    expect(response.body).toEqual({ error: "Student not found" });
  });

  it("updates a task status when the status is valid", async () => {
    const response = await request(app).patch("/tasks/tsk_005/status").send({ status: "COMPLETE" }).expect(200);

    expect(response.body).toMatchObject({
      id: "tsk_005",
      status: "COMPLETE",
    });
  });

  it("returns 400 when a task status is invalid", async () => {
    const response = await request(app).patch("/tasks/tsk_001/status").send({ status: "DONE" }).expect(400);

    expect(response.body).toEqual({ error: "Invalid status" });
  });
});
