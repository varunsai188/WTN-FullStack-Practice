
import "./StudentCard.css";

function StudentCard({ name, studentId, course, email }) {
  return (
    <article className="student-card">
      <div className="student-card-top">
        <div className="student-card-avatar">
          {name.charAt(0)}
        </div>

        <span className="student-status">Active</span>
      </div>

      <h3>{name}</h3>

      <div className="student-card-details">
        <p>
          <strong>Student ID</strong>
          <span>{studentId}</span>
        </p>

        <p>
          <strong>Course</strong>
          <span>{course}</span>
        </p>

        <p>
          <strong>Email</strong>
          <span>{email}</span>
        </p>
      </div>
    </article>
  );
}

export default StudentCard;
