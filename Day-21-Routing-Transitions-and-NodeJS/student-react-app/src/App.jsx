
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
} from "react-router-dom";

import PortalLayout from "./components/PortalLayout";

import Home from "./pages/Home";
import Student from "./pages/Student";
import StudentDetails from "./pages/StudentDetails";
import Courses from "./pages/Courses";
import About from "./pages/About";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <span>STUDENT MANAGEMENT SYSTEM</span>
          <h1>Day 21 - Routing Transitions and Node.js</h1>
        </header>

        <main className="main-content">
          <div className="breadcrumb">
            <Link to="/portal">Home</Link>
            <span>/</span>
            <Link to="/portal">Student Portal</Link>
          </div>

          <Routes>
            {/* Redirect root URL to Student Portal */}
            <Route
              path="/"
              element={<Navigate to="/portal" replace />}
            />

            {/* Nested Student Portal Routes */}
            <Route path="/portal" element={<PortalLayout />}>
              <Route index element={<Home />} />

              {/* Exercise 1: Nested Routing */}
              <Route path="students" element={<Student />} />

              {/* Exercise 2: Dynamic Routing */}
              <Route
                path="students/:studentId"
                element={<StudentDetails />}
              />

              <Route path="courses" element={<Courses />} />
              <Route path="about" element={<About />} />
            </Route>

            {/* Invalid URL */}
            <Route
              path="*"
              element={
                <div className="not-found">
                  <h2>404 - Page Not Found</h2>
                  <p>The page you requested does not exist.</p>
                  <Link to="/portal">Return to Student Portal</Link>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="app-footer">
          <p>
            © 2026 Student Management System. All rights reserved.
          </p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
