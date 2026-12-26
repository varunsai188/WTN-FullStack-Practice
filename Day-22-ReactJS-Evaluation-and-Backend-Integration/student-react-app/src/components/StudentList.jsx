
import { useEffect, useState } from "react";
import { getStudents } from "../api/studentApi";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getStudents()
      .then((response) => {
        setStudents(response.data.students || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Student API Error:", err);
        setError("Unable to load students. Please check the backend server.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="status-message">Loading student records...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <section className="student-section">
      <div className="section-heading">
        <span className="section-kicker">ACADEMIC DIRECTORY</span>
        <h2>Student Management Dashboard</h2>
        <p>Student records retrieved from the Spring Boot REST API.</p>
      </div>

      <div className="student-grid">
        {students.map((student) => (
          <article className="student-card" key={student.id}>
            <div className="student-avatar">
              {student.name.charAt(0)}
            </div>

            <span className="student-status">Active</span>

            <h3>{student.name}</h3>
            <p><strong>Student ID:</strong> {student.id}</p>
            <p><strong>Department:</strong> {student.department}</p>
            <p><strong>Course:</strong> {student.course}</p>
            <p><strong>Email:</strong> {student.email}</p>
          </article>
        ))}
      </div>

      <p className="student-count">
        Total Students: <strong>{students.length}</strong>
      </p>
    </section>
  );
}

export default StudentList;
