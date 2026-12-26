
import StudentProfile from "./StudentProfile";
import StudentSummary from "./StudentSummary";

function ContextDemo() {
  return (
    <div className="page-container context-page">
      <section className="page-heading">
        <span className="section-kicker">REACT CONCEPT</span>
        <h2>Context API Dashboard</h2>
        <p>
          Sharing student information across components without
          prop drilling.
        </p>
      </section>

      <section className="context-grid">
        <div className="context-panel">
          <StudentProfile />
        </div>

        <div className="context-panel">
          <StudentSummary />
        </div>
      </section>

      <section className="context-note">
        <div className="context-note-icon">💡</div>
        <div>
          <h3>How Context API Works</h3>
          <p>
            StudentProvider stores student information and makes it
            available to components through useStudent(). Both
            components access the same shared data without receiving
            student details through props.
          </p>
        </div>
      </section>
    </div>
  );
}

export default ContextDemo;
