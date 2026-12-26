
function About() {
  const technologies = [
    {
      icon: "⚛️",
      name: "React JS",
      description: "Component-based user interfaces",
    },
    {
      icon: "🟨",
      name: "JavaScript",
      description: "Application logic and interactivity",
    },
    {
      icon: "⚡",
      name: "Vite",
      description: "Fast development and build tooling",
    },
    {
      icon: "🎨",
      name: "CSS",
      description: "Responsive layouts and visual design",
    },
  ];

  return (
    <div className="page-container about-page">

      <section className="about-hero">
        <span className="section-kicker">ABOUT OUR PLATFORM</span>
        <h2>Making student management simpler.</h2>
        <p>
          The Student Management System is a web application
          designed to organize student records and course
          information through a simple, accessible interface.
        </p>
      </section>

      <section className="about-grid">
        <article className="about-card">
          <div className="about-icon">🎯</div>
          <h3>Our Purpose</h3>
          <p>
            To provide an organized platform for viewing student
            information, exploring courses and understanding
            essential academic details.
          </p>
        </article>

        <article className="about-card">
          <div className="about-icon">🚀</div>
          <h3>Our Approach</h3>
          <p>
            We use modern frontend technologies to create
            reusable components, responsive pages and a
            smooth user experience.
          </p>
        </article>
      </section>

      <section className="technology-section">
        <div className="page-heading">
          <span className="section-kicker">BUILT WITH</span>
          <h2>Technologies Used</h2>
          <p>The tools powering this application.</p>
        </div>

        <div className="technology-grid">
          {technologies.map((technology) => (
            <article className="technology-card" key={technology.name}>
              <div className="technology-icon">
                {technology.icon}
              </div>

              <div>
                <h3>{technology.name}</h3>
                <p>{technology.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

    </div>
  );
}

export default About;
