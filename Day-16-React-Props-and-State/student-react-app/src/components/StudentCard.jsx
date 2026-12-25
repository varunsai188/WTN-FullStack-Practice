
import "./StudentCard.css";

function StudentCard({ studentId, studentName, department, marks }) {
  return (
    <div className="props-student-card">
      <div className="props-card-header">
        <div className="props-avatar">
          {studentName.charAt(0)}
        </div>

        <span className="props-badge">Student</span>
      </div>

      <h2>{studentName}</h2>

      <div className="props-card-details">
        <div className="props-detail">
          <span>Student ID</span>
          <strong>{studentId}</strong>
        </div>

        <div className="props-detail">
          <span>Department</span>
          <strong>{department}</strong>
        </div>

        <div className="props-detail">
          <span>Marks</span>
          <strong>{marks} / 100</strong>
        </div>
      </div>
    </div>
  );
}

export default StudentCard;
