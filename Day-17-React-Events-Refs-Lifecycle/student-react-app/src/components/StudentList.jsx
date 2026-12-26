
import students from "../StudentData";

function StudentList() {
  return (
    <section className="student-list-section">
      <div className="section-heading">
        <h2>Student Directory</h2>
        <span>{students.length} Students</span>
      </div>

      <div className="student-list">
        {students.map((student) => (
          <div className="student-list-item" key={student.id}>
            <div className="student-avatar">
              {student.name.charAt(0)}
            </div>

            <div className="student-list-info">
              <h3>{student.name}</h3>
              <p>ID: {student.studentId}</p>
            </div>

            <span className="student-status">Active</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudentList;
