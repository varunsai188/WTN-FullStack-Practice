
import { NavLink, Outlet } from "react-router-dom";

function PortalLayout() {
  return (
    <div className="portal-layout">
      <header className="portal-heading">
        <span className="section-kicker">STUDENT PORTAL</span>
        <h1>Student Academic Portal</h1>
        <p>Explore your academic information in one place.</p>
      </header>

      <nav className="portal-nav">
        <NavLink to="/portal" end>Overview</NavLink>
        <NavLink to="/portal/students">Students</NavLink>
        <NavLink to="/portal/courses">Courses</NavLink>
        <NavLink to="/portal/about">About</NavLink>
      </nav>

      <main className="portal-content">
        <Outlet />
      </main>
    </div>
  );
}

export default PortalLayout;
