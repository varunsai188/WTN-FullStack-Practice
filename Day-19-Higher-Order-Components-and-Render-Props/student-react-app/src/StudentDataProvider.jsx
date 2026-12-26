function StudentDataProvider({ render }) {
  const student = {
    name: "Donthula Varun Sai",
    studentId: "2300030172",
    department: "Computer Science",
    course: "Full Stack Development",
  };

  return (
    <div>
      {render(student)}
    </div>
  );
}

export default StudentDataProvider;