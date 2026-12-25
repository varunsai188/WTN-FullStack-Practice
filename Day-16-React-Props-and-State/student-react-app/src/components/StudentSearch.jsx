
import { useState } from "react";
import "./StudentSearch.css";

function StudentSearch() {
  const [searchTerm, setSearchTerm] = useState("");

  const students = [
    {
      id: "2300030172",
      name: "Donthula Varun Sai",
      department: "Full Stack Development",
      email: "varun@example.com",
    },
    {
      id: "2300030173",
      name: "Rahul Kumar",
      department: "Computer Science",
      email: "rahul@example.com",
    },
    {
      id: "2300030174",
      name: "Priya Sharma",
      department: "Information Technology",
      email: "priya@example.com",
    },
    {
      id: "2300030175",
      name: "Arjun Reddy",
      department: "Software Engineering",
      email: "arjun@example.com",
    },
    {
      id: "2300030176",
      name: "Sneha Patel",
      department: "Data Science",
      email: "sneha@example.com",
    },
  ];

  const filteredStudents = students.filter((student) => {
    const search = searchTerm.toLowerCase();

    return (
      student.name.toLowerCase().includes(search) ||
      student.id.includes(search) ||
      student.department.toLowerCase().includes(search) ||
      student.email.toLowerCase().includes(search)
    );
  });

  return (
    <section className="search-container">
      <div className="search-heading">
        <h2>Student Directory</h2>
        <p>Search students by name, ID, department or email.</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search student records..."
          aria-label="Search student records"
        />

        <button
          type="button"
          onClick={() => setSearchTerm("")}
        >
          Clear
        </button>
      </div>

      <div className="search-summary">
        Showing {filteredStudents.length} of {students.length} students
      </div>

      <div className="search-results">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <article className="search-student-card" key={student.id}>
              <div className="student-avatar">
                {student.name.charAt(0)}
              </div>

              <div className="student-information">
                <h3>{student.name}</h3>
                <p><strong>Student ID:</strong> {student.id}</p>
                <p><strong>Department:</strong> {student.department}</p>
                <p><strong>Email:</strong> {student.email}</p>
              </div>
            </article>
          ))
        ) : (
          <div className="no-results">
            <h3>No students found</h3>
            <p>Try searching with another name, ID or department.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default StudentSearch;
