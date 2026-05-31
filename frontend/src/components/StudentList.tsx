// Renders the default student landing list sorted by urgency.
import UrgencyBadge from "./UrgencyBadge";
import type { StudentSummary, UrgencyLevel } from "../types";

interface StudentListProps {
  students: StudentSummary[];
  onStudentSelect: (studentId: string) => void;
}

const urgencyRank: Record<UrgencyLevel, number> = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};

/**
 * Displays the selectable landing list with high-urgency records first.
 */
function StudentList({ students, onStudentSelect }: StudentListProps) {
  const sortedStudents = [...students].sort((left, right) => {
    return urgencyRank[left.urgencyLevel] - urgencyRank[right.urgencyLevel] || left.name.localeCompare(right.name);
  });

  return (
    <section className="student-list-section" aria-labelledby="student-list-title">
      <div className="section-heading">
        <h1 id="student-list-title">Students</h1>
        <span className="muted">{students.length} RECORDS</span>
      </div>
      <div className="student-list">
        {sortedStudents.map((student) => (
          <button
            key={student.id}
            type="button"
            className="student-list__row"
            onClick={() => onStudentSelect(student.id)}
          >
            <span className="student-list__identity">
              <strong>{student.name}</strong>
              <span className="mono muted">{student.id}</span>
            </span>
            <span className="student-list__meta">Grade {student.grade}</span>
            <UrgencyBadge level={student.urgencyLevel} />
          </button>
        ))}
      </div>
    </section>
  );
}

export default StudentList;
