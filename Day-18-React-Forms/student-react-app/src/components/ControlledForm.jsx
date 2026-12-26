
import { useState } from "react";
import "./StudentRegistrationForm.css";

function ControlledForm() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    gender: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    alert("Controlled form is working!");
  }

  return (
    <main className="registration-page">
      <header className="registration-header">
        <span>DAY 18 · EXERCISE 2</span>
        <h1>Controlled Components</h1>
        <p>Manage form inputs using React useState.</p>
      </header>

      <section className="registration-card">
        <h2>Student Information</h2>
        <p className="form-description">
          Every input is controlled by React state.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter student name"
              value={formData.studentName}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="Enter roll number"
              value={formData.rollNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              <option value="">Select department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="register-button">
            Submit Controlled Form
          </button>
        </form>

        <div className="ref-result">
          <strong>Live React State Preview</strong>
          <p>Student Name: {formData.studentName || "Not entered"}</p>
          <p>Roll Number: {formData.rollNumber || "Not entered"}</p>
          <p>Email: {formData.email || "Not entered"}</p>
          <p>Department: {formData.department || "Not selected"}</p>
          <p>Gender: {formData.gender || "Not selected"}</p>
        </div>
      </section>

      <footer className="registration-footer">
        React Forms · Controlled Components · useState
      </footer>
    </main>
  );
}

export default ControlledForm;
