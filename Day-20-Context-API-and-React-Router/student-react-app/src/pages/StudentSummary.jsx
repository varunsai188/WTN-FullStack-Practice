import { useStudent } from "../context/useStudent.js";

function StudentSummary() {
  const { student } = useStudent();

  return (
    <div className="summary-card">
      <h3>Global Student Information</h3>

      <p>
        Welcome, <strong>{student.name}</strong>!
      </p>

      <p>
        Your student ID is <strong>{student.studentId}</strong>.
      </p>

      <p>
        You are enrolled in <strong>{student.course}</strong>.
      </p>
    </div>
  );
}

export default StudentSummary;