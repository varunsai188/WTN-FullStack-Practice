
import StudentCardList from "./StudentCardList";

function StudentDetails() {
  return (
    <section className="student-details-section">
      <div className="section-heading">
        <div>
          <h2>Student Details</h2>
          <p>Complete information about registered students</p>
        </div>
      </div>

      <StudentCardList />
    </section>
  );
}

export default StudentDetails;
