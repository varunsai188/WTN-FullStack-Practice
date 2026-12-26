
function Courses() {
  const courses = [
    {
      name: "Full Stack Development",
      duration: "6 Months",
      category: "WEB DEVELOPMENT",
      icon: "💻",
      description:
        "Learn frontend and backend development, databases and modern application building.",
      topics: ["HTML & CSS", "JavaScript", "React JS", "Backend Development"],
    },
    {
      name: "Java Programming",
      duration: "3 Months",
      category: "PROGRAMMING",
      icon: "☕",
      description:
        "Build a strong programming foundation using Java and object-oriented concepts.",
      topics: ["Java Basics", "OOP Concepts", "Collections", "Exception Handling"],
    },
    {
      name: "React JS",
      duration: "2 Months",
      category: "FRONTEND DEVELOPMENT",
      icon: "⚛️",
      description:
        "Build interactive user interfaces using React components, hooks and routing.",
      topics: ["Components", "Props & State", "Hooks", "React Router"],
    },
  ];

  return (
    <div className="page-container">
      <section className="page-heading">
        <span className="section-kicker">LEARNING PROGRAMS</span>
        <h2>Explore Our Courses</h2>
        <p>
          Develop practical skills through structured technology courses.
        </p>
      </section>

      <section className="course-grid">
        {courses.map((course) => (
          <article className="course-card" key={course.name}>
            <div className="course-card-top">
              <div className="course-icon">{course.icon}</div>
              <span className="course-duration">{course.duration}</span>
            </div>

            <span className="course-category">{course.category}</span>
            <h3>{course.name}</h3>
            <p className="course-description">{course.description}</p>

            <div className="course-topics">
              <h4>What you'll learn</h4>
              <ul>
                {course.topics.map((topic) => (
                  <li key={topic}>
                    <span>✓</span> {topic}
                  </li>
                ))}
              </ul>
            </div>

            <div className="course-card-footer">
              <span>Course duration</span>
              <strong>{course.duration}</strong>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default Courses;
