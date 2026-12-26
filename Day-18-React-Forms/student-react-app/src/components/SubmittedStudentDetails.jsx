import { useState } from "react";
import "./SubmittedStudentDetails.css";

function SubmittedStudentDetails() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "Computer Science",
    gender: "Male",
  });

  const [submittedStudent, setSubmittedStudent] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmittedStudent({ ...formData });
  }

  function handleReset() {
    setFormData({
      studentName: "",
      rollNumber: "",
      email: "",
      department: "Computer Science",
      gender: "Male",
    });

    setSubmittedStudent(null);
  }

  return (
    <main className="submitted-page">
      <header className="submitted-heading">
        <span className="submitted-tag">DAY 18 · EXERCISE 5</span>
        <h1>Submitted Student Details</h1>
        <p>Enter student information and display the submitted details.</p>
      </header>

      <section className="submitted-card">
        <h2>Student Registration</h2>
        <p className="submitted-description">
          Fill in the student information and submit the form.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            placeholder="Enter student name"
            value={formData.studentName}
            onChange={handleChange}
            required
          />

          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            placeholder="Enter roll number"
            value={formData.rollNumber}
            onChange={handleChange}
            required
            pattern="[0-9]{10}"
            title="Enter a 10-digit roll number"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Electronics</option>
            <option>Mechanical</option>
            <option>Civil</option>
          </select>

          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <div className="submitted-actions">
            <button type="submit">Submit Student Details</button>
            <button type="button" className="reset-button" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>
      </section>

      {submittedStudent && (
        <section className="student-output">
          <div className="output-heading">
            <span className="success-mark">✓</span>
            <div>
              <h2>Student Details Submitted Successfully</h2>
              <p>The submitted information is displayed below.</p>
            </div>
          </div>

          <div className="student-detail-row">
            <span>Student Name</span>
            <strong>{submittedStudent.studentName}</strong>
          </div>

          <div className="student-detail-row">
            <span>Roll Number</span>
            <strong>{submittedStudent.rollNumber}</strong>
          </div>

          <div className="student-detail-row">
            <span>Email</span>
            <strong>{submittedStudent.email}</strong>
          </div>

          <div className="student-detail-row">
            <span>Department</span>
            <strong>{submittedStudent.department}</strong>
          </div>

          <div className="student-detail-row">
            <span>Gender</span>
            <strong>{submittedStudent.gender}</strong>
          </div>
        </section>
      )}

      <footer className="submitted-footer">
        React Forms · useState · Form Submission
      </footer>
    </main>
  );
}

export default SubmittedStudentDetails;