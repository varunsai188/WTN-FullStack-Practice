
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import Student from "./pages/Student";
import Courses from "./pages/Courses";
import About from "./pages/About";
import ContextDemo from "./pages/ContextDemo";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

import StudentProvider from "./context/StudentProvider";
import AuthProvider from "./context/AuthProvider";
import { useAuth } from "./context/useAuth";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function AppLayout() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const isLoginPage = location.pathname === "/login";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app">
      {!isLoginPage && (
        <>
          <header className="app-header">
            <div className="header-content">
              <div className="header-badge">
                STUDENT PORTAL
              </div>

              <h1>Student Management System</h1>

              <p>Day 20 - Context API and React Router</p>
            </div>
          </header>

          <nav className="navbar">
            <div className="nav-container">
              <NavLink to="/" className="nav-brand">
                SMS
              </NavLink>

              <div className="nav-links">
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/students">Students</NavLink>
                <NavLink to="/courses">Courses</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/context-demo">Context API</NavLink>

                {!isAuthenticated ? (
                  <NavLink to="/login" className="nav-login">
                    Login
                  </NavLink>
                ) : (
                  <>
                    <NavLink to="/profile">Profile</NavLink>

                    <button
                      className="nav-logout"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </nav>
        </>
      )}

      <main className={isLoginPage ? "login-main" : "main-content"}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<Student />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/context-demo" element={<ContextDemo />} />
          <Route path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* 404 Route */}
          <Route
            path="*"
            element={
              <div className="not-found">
                <h2>404 - Page Not Found</h2>
                <p>The page you requested does not exist.</p>
                <NavLink to="/">Return Home</NavLink>
              </div>
            }
          />
        </Routes>
      </main>

      {!isLoginPage && (
        <footer className="app-footer">
          <div className="footer-content">
            <h3>Student Management System</h3>

            <p>
              Manage students, courses and academic information efficiently.
            </p>

            <div className="footer-divider"></div>

            <span>
              © 2026 Student Management System. All rights reserved.
            </span>
          </div>
        </footer>
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <StudentProvider>
        <AuthProvider>
          <AppLayout />
        </AuthProvider>
      </StudentProvider>
    </BrowserRouter>
  );
}

export default App;
