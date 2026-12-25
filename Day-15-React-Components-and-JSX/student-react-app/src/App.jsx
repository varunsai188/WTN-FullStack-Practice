
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";
import StudentDetails from "./components/StudentDetails";
import students from "./StudentData";
import "./App.css";

function App() {
  const totalCourses = new Set(
    students.map((student) => student.course)
  ).size;

  return (
    <div className="app">
      <Header />

      <main className="dashboard">
        <section className="dashboard-summary">
          <div className="summary-card">
            <span>Total Students</span>
            <strong>{students.length}</strong>
            <small>Registered students</small>
          </div>

          <div className="summary-card">
            <span>Student Records</span>
            <strong>{students.length}</strong>
            <small>Complete profiles</small>
          </div>

          <div className="summary-card">
            <span>Courses</span>
            <strong>{totalCourses}</strong>
            <small>Unique courses</small>
          </div>
        </section>

        <StudentList />

        <StudentDetails />
      </main>

      <Footer />
    </div>
  );
}

export default App;
