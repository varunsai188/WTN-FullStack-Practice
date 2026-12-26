function StudentList() {
  const students = [
    { id: 1, name: "Varun Sai", department: "Computer Science" },
    { id: 2, name: "Rahul Kumar", department: "Information Technology" },
    { id: 3, name: "Priya Sharma", department: "Data Science" },
  ];

  return (
    <section className="demo-card">
      <h2>Student List</h2>
      <p>Student records displayed using a Higher Order Component.</p>

      {students.map((student) => (
        <div className="demo-item" key={student.id}>
          <strong>{student.name}</strong>
          <span>{student.department}</span>
        </div>
      ))}
    </section>
  );
}

export default StudentList;