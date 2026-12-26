
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./App.css";

const API_URL = "http://localhost:8080/api/students";

const emptyForm = {
  id: "",
  name: "",
  department: "",
  course: "",
  email: "",
};

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch students from Spring Boot
  const fetchStudents = async () => {
    try {
      const response = await axios.get(API_URL);

      setStudents(response.data.students || []);
      setError("");
    } catch {
      setError(
        "Unable to load students. Check whether Spring Boot is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial API request when the component mounts
  useEffect(() => {
    let isMounted = true;

    axios
      .get(API_URL)
      .then((response) => {
        if (isMounted) {
          setStudents(response.data.students || []);
          setError("");
        }
      })
      .catch(() => {
        if (isMounted) {
          setError(
            "Unable to load students. Check whether Spring Boot is running."
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Search students by name or student ID
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query)
    );
  }, [students, search]);

  // Handle form input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Reset the form
  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setMessage("");
  };

  // Register or update a student
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMessage("");

    try {
      setSaving(true);

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, {
          name: form.name,
          department: form.department,
          course: form.course,
          email: form.email,
        });

        setMessage("Student details updated successfully.");
      } else {
        await axios.post(API_URL, form);

        setMessage("Student registered successfully.");
      }

      resetForm();
      await fetchStudents();
    } catch (err) {
      if (err.response?.status === 409) {
        setError("This Student ID already exists.");
      } else if (err.response?.status === 400) {
        setError("Please enter valid student details.");
      } else {
        setError(
          "Operation failed. Please check the backend server."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Load student details into the form for editing
  const handleEdit = (student) => {
    setForm({
      id: student.id,
      name: student.name,
      department: student.department,
      course: student.course,
      email: student.email,
    });

    setEditingId(student.id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete a student
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      await axios.delete(`${API_URL}/${id}`);

      if (editingId === id) {
        resetForm();
      }

      setMessage("Student deleted successfully.");

      await fetchStudents();
    } catch {
      setError(
        "Unable to delete student. Please try again."
      );
    }
  };

  return (
    <div className="app">

      {/* Header */}
      <header className="app-header">
        <span>STUDENT MANAGEMENT SYSTEM</span>

        <h1>ReactJS and Spring Boot Integration</h1>

        <p>Day 22 | Student Management Dashboard</p>
      </header>

      <main className="dashboard">

        {/* Welcome Section */}
        <section className="welcome-section">
          <span className="section-label">
            ACADEMIC DIRECTORY
          </span>

          <h2>Student Management Dashboard</h2>

          <p>
            Manage student registrations and academic records
            through the Spring Boot REST API.
          </p>
        </section>

        {/* Success Message */}
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Student Registration Form */}
        <section className="form-section">

          <div className="section-heading">
            <div>
              <span className="section-label">
                STUDENT DETAILS
              </span>

              <h2>
                {editingId
                  ? "Update Student"
                  : "Register New Student"}
              </h2>
            </div>

            {editingId && (
              <button
                className="cancel-button"
                type="button"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="student-form"
          >
            <div className="form-grid">

              <label>
                Student ID

                <input
                  type="text"
                  name="id"
                  value={form.id}
                  onChange={handleChange}
                  placeholder="Enter student ID"
                  disabled={Boolean(editingId)}
                  required
                />
              </label>

              <label>
                Student Name

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  required
                />
              </label>

              <label>
                Department

                <input
                  type="text"
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="Enter department"
                  required
                />
              </label>

              <label>
                Course

                <input
                  type="text"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                  placeholder="Enter course"
                  required
                />
              </label>

              <label className="full-width">
                Email Address

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  required
                />
              </label>

            </div>

            <button
              className="primary-button"
              type="submit"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Student"
                  : "Register Student"}
            </button>

          </form>
        </section>

        {/* Registered Student List */}
        <section className="list-section">

          <div className="section-heading">
            <div>
              <span className="section-label">
                ACADEMIC DIRECTORY
              </span>

              <h2>Registered Students</h2>

              <p>
                View, search, update and delete student records.
              </p>
            </div>

            <div className="student-count">
              {students.length} Students
            </div>
          </div>

          {/* Search Field */}
          <div className="search-box">
            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search by student name or ID..."
            />
          </div>

          {/* Loading and Student Records */}
          {loading ? (
            <p className="status-message">
              Loading student records...
            </p>
          ) : filteredStudents.length === 0 ? (
            <p className="empty-message">
              No matching student records found.
            </p>
          ) : (
            <div className="table-wrapper">

              <table>
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Student Name</th>
                    <th>Department</th>
                    <th>Course</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>

                      <td>{student.id}</td>

                      <td className="student-name">
                        {student.name}
                      </td>

                      <td>{student.department}</td>

                      <td>{student.course}</td>

                      <td>{student.email}</td>

                      <td>
                        <div className="action-buttons">

                          <button
                            className="edit-button"
                            type="button"
                            onClick={() =>
                              handleEdit(student)
                            }
                          >
                            Edit
                          </button>

                          <button
                            className="delete-button"
                            type="button"
                            onClick={() =>
                              handleDelete(student.id)
                            }
                          >
                            Delete
                          </button>

                        </div>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          )}

        </section>

      </main>

      {/* Footer */}
      <footer className="app-footer">
        © 2026 Student Management System
      </footer>

    </div>
  );
}

export default App;
