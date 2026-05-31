// Verifies that the student list renders provided student records.
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import StudentList from "../components/StudentList";
import type { StudentSummary } from "../types";

const students: StudentSummary[] = [
  { id: "stu_001", name: "Maya Patel", grade: 11, urgencyLevel: "HIGH" },
  { id: "stu_002", name: "Jordan Lee", grade: 12, urgencyLevel: "MEDIUM" },
  { id: "stu_003", name: "Carlos Rivera", grade: 10, urgencyLevel: "LOW" },
];

describe("StudentList", () => {
  it("renders all student names", () => {
    render(<StudentList students={students} onStudentSelect={() => undefined} />);

    expect(screen.getByText("Maya Patel")).toBeInTheDocument();
    expect(screen.getByText("Jordan Lee")).toBeInTheDocument();
    expect(screen.getByText("Carlos Rivera")).toBeInTheDocument();
  });
});
