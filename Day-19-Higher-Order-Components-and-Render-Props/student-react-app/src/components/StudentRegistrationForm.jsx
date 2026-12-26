
import "./StudentRegistrationForm.css";

function StudentRegistrationForm() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className="registration-page">
      <header className="registration-header">
        <span>DAY 18 · EXERCISE 1</span>
        <h1>Student Registration Form</h1>
        <p>Enter the student details in the registration form.</p>
      </header>

      <section className="registration-card">
        <h2>Student Information</h2>
        <p className="form-description">
          Please provide the following information.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="studentName">Student Name</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Enter student name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="rollNumber">Roll Number</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="Enter roll number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
            />
          </div>

          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select id="department" name="department" defaultValue="">
              <option value="" disabled>Select department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Electronics">Electronics</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Civil">Civil</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender" defaultValue="">
              <option value="" disabled>Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="register-button">
            Register Student
          </button>
        </form>
      </section>

      <footer className="registration-footer">
        React Forms · Student Registration
      </footer>
    </main>
  );
}

export default StudentRegistrationForm;
