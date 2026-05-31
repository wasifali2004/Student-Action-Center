// Displays the selected student's core profile details.
import UrgencyBadge from "./UrgencyBadge";
import type { Student, UrgencyLevel } from "../types";

interface StudentProfileProps {
  student: Student;
  urgencyLevel: UrgencyLevel;
}

function StudentProfile({ student, urgencyLevel }: StudentProfileProps) {
  return (
    <section className="profile-section" aria-labelledby="student-profile-title">
      <div className="profile-heading">
        <h1 id="student-profile-title">{student.name}</h1>
        <UrgencyBadge level={urgencyLevel} />
      </div>
      <div className="profile-meta">
        <span className="mono muted">{student.id}</span>
        <span>Grade {student.grade}</span>
        <span>Assigned counselor: {student.counselor}</span>
      </div>
    </section>
  );
}

export default StudentProfile;
