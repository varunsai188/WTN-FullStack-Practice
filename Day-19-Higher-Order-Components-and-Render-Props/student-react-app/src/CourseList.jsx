function CourseList() {
  const courses = [
    { id: 1, name: "Full Stack Development", duration: "6 Months" },
    { id: 2, name: "Java Programming", duration: "3 Months" },
    { id: 3, name: "React JS", duration: "2 Months" },
  ];

  return (
    <section className="demo-card">
      <h2>Course List</h2>
      <p>Available courses displayed using a Higher Order Component.</p>

      {courses.map((course) => (
        <div className="demo-item" key={course.id}>
          <strong>{course.name}</strong>
          <span>{course.duration}</span>
        </div>
      ))}
    </section>
  );
}

export default CourseList;