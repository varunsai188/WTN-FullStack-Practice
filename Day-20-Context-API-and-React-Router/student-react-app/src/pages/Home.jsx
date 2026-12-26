
import { Link } from "react-router-dom";

function Home() {
  const stats = [
    {
      icon: "🎓",
      value: "03",
      label: "Registered Students",
    },
    {
      icon: "📚",
      value: "03",
      label: "Available Courses",
    },
    {
      icon: "💻",
      value: "100%",
      label: "Learning Focus",
    },
  ];

  const quickLinks = [
    {
      icon: "👨‍🎓",
      title: "Student Directory",
      description:
        "View student profiles, student IDs and academic information.",
      link: "/students",
    },
    {
      icon: "📖",
      title: "Explore Courses",
      description:
        "Discover technology courses, subjects and course duration.",
      link: "/courses",
    },
    {
      icon: "ℹ️",
      title: "About the System",
      description:
        "Learn about our student management platform and technologies.",
      link: "/about",
    },
  ];

  return (
    <div className="page-container home-page">

      {/* HERO SECTION */}

      <section className="home-hero">
        <div className="hero-content">

          <span className="page-eyebrow">
            STUDENT PORTAL
          </span>

          <h2>
            Welcome to your academic space.
          </h2>

          <p>
            Manage student information, explore courses
            and stay connected with your learning journey.
            Everything you need is organized in one place.
          </p>

          <Link to="/students" className="primary-link">
            Explore Students
            <span>→</span>
          </Link>

        </div>

        <div className="hero-decoration" aria-hidden="true">
          <span>🎓</span>
        </div>
      </section>

      {/* STATISTICS SECTION */}

      <section className="stats-grid">

        {stats.map((stat) => (
          <article className="stat-card" key={stat.label}>

            <div className="stat-icon">
              {stat.icon}
            </div>

            <div>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>

          </article>
        ))}

      </section>

      {/* QUICK ACCESS SECTION */}

      <section className="home-section">

        <div className="section-heading">

          <span className="section-kicker">
            QUICK ACCESS
          </span>

          <h2>Explore the platform</h2>

          <p>
            Everything you need to manage academic
            information, organized in one place.
          </p>

        </div>

        <div className="quick-links-grid">

          {quickLinks.map((item) => (
            <Link
              to={item.link}
              className="quick-link-card"
              key={item.title}
            >

              <div className="quick-link-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="card-arrow">
                Explore →
              </span>

            </Link>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;
