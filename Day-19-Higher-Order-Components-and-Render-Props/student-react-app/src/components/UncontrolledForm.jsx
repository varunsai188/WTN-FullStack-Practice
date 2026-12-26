import { useRef, useState } from "react";
import "./UncontrolledForm.css";

function UncontrolledForm() {
  const nameRef = useRef(null);
  const rollNumberRef = useRef(null);
  const emailRef = useRef(null);
  const departmentRef = useRef(null);
  const genderRef = useRef(null);

  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const student = {
      name: nameRef.current.value.trim(),
      rollNumber: rollNumberRef.current.value.trim(),
      email: emailRef.current.value.trim(),
      department: departmentRef.current.value,
      gender: genderRef.current.value,
    };

    setSubmittedData(student);
  }

  return (
    <main className="uncontrolled-page">
      <header className="uncontrolled-heading">
        <span className="uncontrolled-tag">
          DAY 18 · EXERCISE 3
        </span>

        <h1>Uncontrolled Components</h1>

        <p>
          Manage form inputs using useRef and access DOM values.
        </p>
      </header>

      <section className="uncontrolled-card">
        <h2>Student Information</h2>
        <p className="uncontrolled-description">
          Enter student details and submit the form.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="uncontrolled-field">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              type="text"
              ref={nameRef}
              defaultValue=""
              placeholder="Enter student name"
              required
            />
          </div>

          <div className="uncontrolled-field">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              type="text"
              ref={rollNumberRef}
              defaultValue=""
              placeholder="Enter roll number"
              required
            />
          </div>

          <div className="uncontrolled-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              ref={emailRef}
              defaultValue=""
              placeholder="Enter email address"
              required
            />
          </div>

          <div className="uncontrolled-field">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              ref={departmentRef}
              defaultValue="Computer Science"
            >
              <option value="Computer Science">
                Computer Science
              </option>
              <option value="Information Technology">
                Information Technology
              </option>
              <option value="Electronics">
                Electronics
              </option>
              <option value="Mechanical">
                Mechanical
              </option>
              <option value="Civil">
                Civil
              </option>
            </select>
          </div>

          <div className="uncontrolled-field">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              ref={genderRef}
              defaultValue="Male"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            className="uncontrolled-submit"
          >
            Submit Student Details
          </button>
        </form>

        {submittedData && (
          <div className="uncontrolled-result">
            <h3>Submitted Student Details</h3>

            <p>
              <strong>Student Name:</strong>{" "}
              {submittedData.name}
            </p>

            <p>
              <strong>Roll Number:</strong>{" "}
              {submittedData.rollNumber}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {submittedData.email}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {submittedData.department}
            </p>

            <p>
              <strong>Gender:</strong>{" "}
              {submittedData.gender}
            </p>
          </div>
        )}
      </section>

      <footer className="uncontrolled-footer">
        React Forms · Uncontrolled Components · useRef
      </footer>
    </main>
  );
}

export default UncontrolledForm;