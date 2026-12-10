import { useState } from "react";
import "./Login.css";

export default function Login({ onBack, onLogin }) {
  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (typeof onLogin !== "function") {
      setError("Login is currently unavailable. Please try again.");
      return;
    }

    setError("");
    onLogin(role);
  }

  return (
    <main className="login-page">

      {/* BACKGROUND */}

      <div className="login-background" />
      <div className="login-background-overlay" />

      {/* NAVIGATION */}

      <header className="login-navbar">

        <button
          className="login-brand"
          type="button"
          onClick={() => onBack?.()}
        >
          <span className="login-brand-icon">C</span>

          <span className="login-brand-text">
            CAMPUS<span>OS</span>
            <small>SMART CAMPUS 3.0</small>
          </span>
        </button>

        <button
          className="login-back"
          type="button"
          onClick={() => onBack?.()}
        >
          <span>←</span> Back to Home
        </button>

      </header>

      {/* MAIN CONTENT */}

      <section className="login-main">

        {/* LEFT SIDE */}

        <div className="login-intro">

          <div className="login-eyebrow">
            <span />
            YOUR CAMPUS. ONE PLATFORM.
          </div>

          <p className="login-overline">
            WELCOME TO
          </p>

          <h1>
            Your campus.
            <br />
            Your journey.
            <br />
            <em>Your future.</em>
          </h1>

          <p className="login-description">
            One intelligent space for your academic journey,
            campus activities and everyday college experience.
          </p>

          <div className="login-intro-divider" />

          <div className="login-intro-bottom">

            <span className="login-star">✳</span>

            <div>
              <strong>One platform. Multiple possibilities.</strong>
              <small>
                Experience a smarter way to stay connected.
              </small>
            </div>

          </div>

          <div className="login-campus-caption">
            SARASWATI COLLEGE OF ENGINEERING
          </div>

        </div>

        {/* RIGHT SIDE LOGIN CARD */}

        <section className="login-card">

          <div className="login-card-top">
            <span className="login-card-label">
              CAMPUSOS ACCESS
            </span>

            <span className="login-card-number">
              01 / 01
            </span>
          </div>

          <div className="login-card-heading">

            <h2>Welcome back<span>.</span></h2>

            <p>
              Sign in to continue your campus journey.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            {/* ROLE SELECTION */}

            <label className="login-label">
              SELECT YOUR ROLE
            </label>

            <div className="login-roles">

              {["Student", "Faculty", "Admin"].map((item) => (

                <button
                  type="button"
                  key={item}
                  className={`login-role ${
                    role === item ? "selected" : ""
                  }`}
                  onClick={() => {
                    setRole(item);
                    setError("");
                  }}
                  aria-pressed={role === item}
                >
                  {item}

                  {role === item && (
                    <span className="role-check">✓</span>
                  )}

                </button>

              ))}

            </div>

            {/* EMAIL */}

            <div className="login-field">

              <label
                className="login-label"
                htmlFor="login-email"
              >
                EMAIL ADDRESS
              </label>

              <input
                id="login-email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                autoComplete="username"
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="login-field">

              <label
                className="login-label"
                htmlFor="login-password"
              >
                PASSWORD
              </label>

              <div className="login-password-wrap">

                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>

              </div>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div className="login-error" role="alert">
                <span>!</span>
                {error}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="login-submit"
            >
              <span>Enter Dashboard</span>
              <span className="login-submit-arrow">↗</span>
            </button>

          </form>

          <div className="login-card-note">
            <span>ⓘ</span>
            <p>
              Demo access is enabled. This screen does not
              perform real password authentication.
            </p>
          </div>

          <div className="login-card-footer">
            <span>SECURE CAMPUS EXPERIENCE</span>
            <span>© CAMPUSOS 2026</span>
          </div>

        </section>

      </section>

      {/* BOTTOM FOOTER */}

      <footer className="login-footer">
        <span>DESIGNED FOR THE CAMPUS GENERATION</span>
        <span>LEARN. CONNECT. GROW.</span>
      </footer>

    </main>
  );
}