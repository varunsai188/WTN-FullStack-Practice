
function Student() {
  const students = [
    {
      id: "2300030172",
      name: "Donthula Varun Sai",
      department: "Computer Science",
      course: "Full Stack Development",
      initial: "V",
    },
    {
      id: "2300030173",
      name: "Rahul Kumar",
      department: "Information Technology",
      course: "Java Programming",
      initial: "R",
    },
    {
      id: "2300030174",
      name: "Priya Sharma",
      department: "Computer Science",
      course: "React JS",
      initial: "P",
    },
  ];

  return (
    <div className="page-container">
      <section className="page-heading">
        <span className="section-kicker">ACADEMIC DIRECTORY</span>
        <h2>Student Directory</h2>
        <p>View registered students and their academic information.</p>
      </section>

      <div className="directory-summary">
        <div>
          <span className="summary-number">{students.length}</span>
          <span className="summary-label">Registered Students</span>
        </div>
        <span className="summary-status">● All records available</span>
      </div>

      <section className="student-grid">
        {students.map((student) => (
          <article className="student-card" key={student.id}>
            <div className="student-card-top">
              <div className="student-avatar">{student.initial}</div>
              <span className="student-badge">ACTIVE</span>
            </div>

            <h3>{student.name}</h3>
            <p className="student-id">ID: {student.id}</p>

            <div className="student-info-row">
              <span>Department</span>
              <strong>{student.department}</strong>
            </div>

            <div className="student-info-row">
              <span>Course</span>
              <strong>{student.course}</strong>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Student;
