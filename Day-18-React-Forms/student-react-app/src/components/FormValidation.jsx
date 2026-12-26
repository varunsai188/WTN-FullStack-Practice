
import { useState } from "react";
import "./FormValidation.css";

function FormValidation() {
  const [formData, setFormData] = useState({
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    gender: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));

    setSuccess("");
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required.";
    }

    if (!formData.rollNumber.trim()) {
      newErrors.rollNumber = "Roll number is required.";
    } else if (!/^\d{10}$/.test(formData.rollNumber)) {
      newErrors.rollNumber =
        "Roll number must contain exactly 10 digits.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.department) {
      newErrors.department = "Please select a department.";
    }

    if (!formData.gender) {
      newErrors.gender = "Please select your gender.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (validateForm()) {
      setSuccess("Form validation successful! All details are valid.");
    } else {
      setSuccess("");
    }
  }

  return (
    <main className="validation-page">
      <header className="validation-heading">
        <span>DAY 18 · EXERCISE 4</span>
        <h1>React Form Validation</h1>
        <p>Validate student information before submitting the form.</p>
      </header>

      <form className="validation-card" onSubmit={handleSubmit}>
        <h2>Student Information</h2>
        <p className="validation-description">
          Enter all required details correctly.
        </p>

        <div className="validation-field">
          <label>Student Name</label>
          <input
            type="text"
            name="studentName"
            placeholder="Enter student name"
            value={formData.studentName}
            onChange={handleChange}
          />
          {errors.studentName && (
            <small>{errors.studentName}</small>
          )}
        </div>

        <div className="validation-field">
          <label>Roll Number</label>
          <input
            type="text"
            name="rollNumber"
            placeholder="Enter 10-digit roll number"
            value={formData.rollNumber}
            onChange={handleChange}
          />
          {errors.rollNumber && (
            <small>{errors.rollNumber}</small>
          )}
        </div>

        <div className="validation-field">
          <label>Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <small>{errors.email}</small>
          )}
        </div>

        <div className="validation-field">
          <label>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
          </select>
          {errors.department && (
            <small>{errors.department}</small>
          )}
        </div>

        <div className="validation-field">
          <label>Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && (
            <small>{errors.gender}</small>
          )}
        </div>

        <button type="submit">
          Validate and Submit
        </button>

        {success && (
          <div className="validation-success">
            {success}
          </div>
        )}
      </form>

      <footer className="validation-footer">
        React Forms · Required Fields · Email · Roll Number
      </footer>
    </main>
  );
}

export default FormValidation;
