function StudentProfile({ student }) {
  return (
    <section className="demo-card">
      <span className="card-label">RENDER PROPS EXAMPLE</span>

      <h2>Student Profile</h2>

      <div className="demo-item">
        <strong>Student Name</strong>
        <span>{student.name}</span>
      </div>

      <div className="demo-item">
        <strong>Student ID</strong>
        <span>{student.studentId}</span>
      </div>

      <div className="demo-item">
        <strong>Department</strong>
        <span>{student.department}</span>
      </div>

      <div className="demo-item">
        <strong>Course</strong>
        <span>{student.course}</span>
      </div>
    </section>
  );
}

export default StudentProfile;