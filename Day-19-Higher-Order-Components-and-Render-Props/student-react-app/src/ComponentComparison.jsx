
import { useEffect } from "react";
import "./ComponentComparison.css";

// Sample student data
const student = {
  name: "Donthula Varun Sai",
  studentId: "2300030172",
  department: "Computer Science",
  course: "Full Stack Development",
};

// 1. NORMAL COMPONENT
function NormalStudent() {
  return (
    <div className="comparison-card">
      <span className="comparison-label">01 · NORMAL COMPONENT</span>

      <h2>Normal Component</h2>

      <p className="comparison-description">
        A regular React component that directly displays its own content.
      </p>

      <div className="student-details">
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>Student ID:</strong> {student.studentId}</p>
        <p><strong>Department:</strong> {student.department}</p>
        <p><strong>Course:</strong> {student.course}</p>
      </div>

      <div className="concept-note">
        Content is written directly inside the component.
      </div>
    </div>
  );
}

// 2. HIGHER ORDER COMPONENT
function withLogger(WrappedComponent) {
  function EnhancedComponent(props) {
    useEffect(() => {
      console.log(
        `${WrappedComponent.name} mounted using HOC`
      );

      return () => {
        console.log(
          `${WrappedComponent.name} unmounted using HOC`
        );
      };
    }, []);

    return <WrappedComponent {...props} />;
  }

  EnhancedComponent.displayName =
    `withLogger(${WrappedComponent.displayName || WrappedComponent.name})`;

  return EnhancedComponent;
}

function StudentInfo() {
  return (
    <div className="student-details">
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Student ID:</strong> {student.studentId}</p>
      <p><strong>Department:</strong> {student.department}</p>
      <p><strong>Course:</strong> {student.course}</p>
    </div>
  );
}

const EnhancedStudentInfo = withLogger(StudentInfo);

function HOCStudent() {
  return (
    <div className="comparison-card">
      <span className="comparison-label">
        02 · HIGHER ORDER COMPONENT
      </span>

      <h2>HOC Component</h2>

      <p className="comparison-description">
        A Higher Order Component adds reusable functionality
        to another component.
      </p>

      <EnhancedStudentInfo />

      <div className="concept-note">
        The withLogger HOC adds lifecycle logging.
      </div>
    </div>
  );
}

// 3. RENDER PROPS
function StudentDataProvider({ render }) {
  return render(student);
}

function RenderPropsStudent() {
  return (
    <div className="comparison-card">
      <span className="comparison-label">
        03 · RENDER PROPS
      </span>

      <h2>Render Props</h2>

      <p className="comparison-description">
        A component shares data through a function passed as a prop.
      </p>

      <StudentDataProvider
        render={(studentData) => (
          <div className="student-details">
            <p><strong>Name:</strong> {studentData.name}</p>
            <p><strong>Student ID:</strong> {studentData.studentId}</p>
            <p><strong>Department:</strong> {studentData.department}</p>
            <p><strong>Course:</strong> {studentData.course}</p>
          </div>
        )}
      />

      <div className="concept-note">
        The render function decides how the data is displayed.
      </div>
    </div>
  );
}

// MAIN COMPARISON COMPONENT
function ComponentComparison() {
  return (
    <main className="comparison-page">
      <header className="comparison-header">
        <span className="comparison-day">
          DAY 19 · EXERCISE 4
        </span>

        <h1>React Component Comparison</h1>

        <p>
          Understanding Normal Components, HOCs and Render Props.
        </p>
      </header>

      <section className="comparison-grid">
        <NormalStudent />
        <HOCStudent />
        <RenderPropsStudent />
      </section>

      <section className="comparison-summary">
        <h2>Concept Comparison</h2>

        <div className="summary-row">
          <strong>Normal Component</strong>
          <span>Displays its own UI and content.</span>
        </div>

        <div className="summary-row">
          <strong>Higher Order Component</strong>
          <span>Enhances another component with reusable functionality.</span>
        </div>

        <div className="summary-row">
          <strong>Render Props</strong>
          <span>Shares data through a function passed as a prop.</span>
        </div>
      </section>

      <footer className="comparison-footer">
        React Concepts · Component Reusability · HOC · Render Props
      </footer>
    </main>
  );
}

export default ComponentComparison;
