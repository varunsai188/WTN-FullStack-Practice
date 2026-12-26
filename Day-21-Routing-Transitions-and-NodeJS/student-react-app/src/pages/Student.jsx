import { Link } from "react-router-dom";
import students from "../data/students";

function Student() {
  return (
    <div className="nested-page">
      <span className="section-kicker">ACADEMIC DIRECTORY</span>

      <h2>Student Directory</h2>

      <p>View registered students and their academic information.</p>

      <div className="student-directory-grid">
        {students.map((student) => (
          <article className="student-directory-card" key={student.id}>
            <div className="student-avatar">
              {student.name.charAt(0)}
            </div>

            <span className="student-status">{student.status}</span>

            <h3>{student.name}</h3>

            <p>Student ID: {student.id}</p>

            <p>Department: {student.department}</p>

            <p>Course: {student.course}</p>

            <Link
              to={`/portal/students/${student.id}`}
              className="student-details-link"
            >
              View Details →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Student;