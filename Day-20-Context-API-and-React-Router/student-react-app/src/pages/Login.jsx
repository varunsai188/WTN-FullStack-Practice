
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const success = login(email.trim(), password);

    if (success) {
      navigate("/profile");
    } else {
      setError("The email or password you entered is incorrect.");
    }
  };

  return (
    <div className="login-screen">

      {/* Left Welcome Panel */}
      <section className="login-welcome">
        <div className="login-brand">
          <div className="login-brand-icon">S</div>
          <span>STUDENT MANAGEMENT SYSTEM</span>
        </div>

        <div className="welcome-content">
          <span className="welcome-tag">YOUR ACADEMIC SPACE</span>

          <h1>
            Manage your
            <br />
            academic journey
            <br />
            <span>with confidence.</span>
          </h1>

          <p>
            Access your student dashboard, explore courses,
            and manage your academic information from one place.
          </p>

          <div className="welcome-features">
            <div>
              <span className="feature-check">✓</span>
              Student information management
            </div>

            <div>
              <span className="feature-check">✓</span>
              Course information and resources
            </div>

            <div>
              <span className="feature-check">✓</span>
              Secure account access
            </div>
          </div>
        </div>

        <div className="welcome-footer">
          © 2026 Student Management System
        </div>
      </section>

      {/* Right Login Panel */}
      <section className="login-form-section">
        <div className="login-form-wrapper">

          <div className="login-mobile-brand">
            <div className="login-brand-icon">S</div>
            <span>STUDENT PORTAL</span>
          </div>

          <div className="login-heading">
            <span className="login-eyebrow">ACCOUNT ACCESS</span>
            <h2>Welcome back</h2>
            <p>Enter your credentials to access your account.</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">

            <div className="login-field">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="login-field">
              <div className="password-label">
                <label htmlFor="password">Password</label>
              </div>

              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                <span>!</span>
                {error}
              </div>
            )}

            <button type="submit" className="login-submit">
              Sign in to your account
              <span>→</span>
            </button>

          </form>

          <div className="login-security">
            <span className="security-icon">✓</span>
            <span>Your account information is protected.</span>
          </div>

          <div className="demo-credentials">
            <div className="demo-heading">
              <span>DEMO ACCESS</span>
              <span className="demo-badge">TEST ACCOUNT</span>
            </div>

            <div className="demo-row">
              <span>Email</span>
              <strong>admin@example.com</strong>
            </div>

            <div className="demo-row">
              <span>Password</span>
              <strong>admin123</strong>
            </div>

            <button
              type="button"
              className="demo-fill"
              onClick={() => {
                setEmail("admin@example.com");
                setPassword("admin123");
                setError("");
              }}
            >
              Fill demo credentials
            </button>
          </div>

          <p className="login-bottom-text">
            Student Management System · Secure Sign In
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;
