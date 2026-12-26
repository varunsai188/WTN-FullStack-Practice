
import StudentCard from "./StudentCard";
import students from "../StudentData";

function StudentCardList() {
  return (
    <div className="student-container">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          studentId={student.studentId}
          course={student.course}
          email={student.email}
        />
      ))}
    </div>
  );
}

export default StudentCardList;
