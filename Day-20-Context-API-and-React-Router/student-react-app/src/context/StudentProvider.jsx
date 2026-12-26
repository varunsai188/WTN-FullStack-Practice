import { useState } from "react";
import StudentContext from "./StudentContext.js";

function StudentProvider({ children }) {
  const [student, setStudent] = useState({
    name: "Donthula Varun Sai",
    studentId: "2300030172",
    department: "Computer Science",
    course: "Full Stack Development",
  });

  const updateStudent = (newStudent) => {
    setStudent((previousStudent) => ({
      ...previousStudent,
      ...newStudent,
    }));
  };

  return (
    <StudentContext.Provider value={{ student, updateStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export default StudentProvider;