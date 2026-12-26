import { Link, useParams } from "react-router-dom";
import students from "../data/students";

function StudentDetails() {
  const { studentId } = useParams();

  const student = students.find(
    (item) => item.id === studentId
  );

  if (!student) {
    return (
      <div className="nested-page">
        <span className="section-kicker">STUDENT RECORD</span>
        <h2>Student Not Found</h2>
        <p>No student exists with ID: {studentId}</p>

        <Link to="/portal/students" className="student-details-link">
          ← Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="nested-page">
      <span className="section-kicker">STUDENT PROFILE</span>

      <h2>Student Details</h2>

      <p>Complete academic information for the selected student.</p>

      <article className="student-detail-card">
        <div className="student-detail-header">
          <div className="student-avatar">
            {student.name.charAt(0)}
          </div>

          <div>
            <h3>{student.name}</h3>
            <span className="student-status">{student.status}</span>
          </div>
        </div>

        <div className="student-detail-row">
          <span>Student ID</span>
          <strong>{student.id}</strong>
        </div>

        <div className="student-detail-row">
          <span>Department</span>
          <strong>{student.department}</strong>
        </div>

        <div className="student-detail-row">
          <span>Course</span>
          <strong>{student.course}</strong>
        </div>

        <div className="student-detail-row">
          <span>Email</span>
          <strong>{student.email}</strong>
        </div>

        <div className="student-detail-row">
          <span>Academic Year</span>
          <strong>{student.year}</strong>
        </div>

        <Link to="/portal/students" className="student-details-link">
          ← Back to Student Directory
        </Link>
      </article>
    </div>
  );
}

export default StudentDetails;