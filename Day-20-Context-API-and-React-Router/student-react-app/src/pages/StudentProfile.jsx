import { useStudent } from "../context/useStudent.js";

function StudentProfile() {
  const { student } = useStudent();

  return (
    <div className="profile-card">
      <div className="profile-avatar">
        {student.name.charAt(0)}
      </div>

      <div className="profile-info">
        <h3>{student.name}</h3>
        <p>Student ID: {student.studentId}</p>
        <p>Department: {student.department}</p>
        <p>Course: {student.course}</p>
      </div>
    </div>
  );
}

export default StudentProfile;