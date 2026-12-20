
import React, { useState } from "react";
import "./Login.css";
import API_URL from "../services/api";

const ROLE_DATA = {
  admin: {
    label: "Admin",
    placeholder: "admin@college.edu",
    statTitle: "Campus Overview",
    metrics: [
      { label: "Students", value: "1,248" },
      { label: "Attendance", value: "94.2%" },
      { label: "Pass Rate", value: "92.6%" },
    ],
  },
  teacher: {
    label: "Teacher",
    placeholder: "faculty@college.edu",
    statTitle: "Faculty Workspace",
    metrics: [
      { label: "Courses", value: "04" },
      { label: "Avg. Class", value: "92.0%" },
      { label: "To Grade", value: "12" },
    ],
  },
  student: {
    label: "Student",
    placeholder: "you@college.edu",
    statTitle: "Semester Overview",
    metrics: [
      { label: "CGPA", value: "8.7" },
      { label: "Attendance", value: "94%" },
      { label: "Credits", value: "72/90" },
    ],
  },
};

export default function Login({ onLoginSuccess }) {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const current = ROLE_DATA[role];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid institutional email.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      if (
        !data.user ||
        !data.user.role ||
        !data.token
      ) {
        setError("Invalid server response. Please try again.");
        return;
      }

      const actualRole = data.user.role.toLowerCase();

      if (actualRole !== role) {
        setError("Please select the correct account role.");
        return;
      }

      onLoginSuccess({
        role: data.user.role,
        user: data.user,
        token: data.token,
        remember,
      });

    } catch (error) {
      console.error("Login error:", error);
      setError("Cannot connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgot = () => {
    setError("");

    if (!email.trim()) {
      setError("Enter your email above first.");
      return;
    }

    setInfo("Password reset will be available in a future version.");
  };

  return (
    <div className="login-page">
      <aside className="login-left">
        <div className="left-overlay"></div>

        <div className="left-content">
          <div className="brand">
            <span className="brand-mark">ET</span>
            <div>
              <strong>EduTrack</strong>
              <small>THE CONNECTED CAMPUS</small>
            </div>
          </div>

          <div className="hero-copy">
            <h1>
              Every student. Every milestone.
              <span> One workspace.</span>
            </h1>

            <p>
              Track attendance, grades, and academic progress
              seamlessly across your campus.
            </p>
          </div>

          <div className="float-card" key={role}>
            <div className="float-card-top">
              <span>{current.statTitle}</span>
              <span className="pill">{current.label}</span>
            </div>

            <div className="metrics-row">
              {current.metrics.map((metric) => (
                <div key={metric.label} className="metric-box">
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <main className="login-right">
        <form className="login-box" onSubmit={handleSubmit} noValidate>
          <div className="login-head">
            <h2>Welcome to EduTrack</h2>
            <p>Sign in to continue to your academic portal.</p>
          </div>

          <div className="role-grid">
            {Object.entries(ROLE_DATA).map(([key, item]) => (
              <button
                key={key}
                type="button"
                className={`role-btn ${role === key ? "active" : ""}`}
                onClick={() => {
                  setRole(key);
                  setError("");
                  setInfo("");
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {error && <div className="msg error">{error}</div>}
          {info && <div className="msg info">{info}</div>}

          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              placeholder={current.placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="field">
            <div className="field-top">
              <span>Password</span>
              <button
                type="button"
                className="link-btn"
                onClick={handleForgot}
              >
                Forgot password?
              </button>
            </div>

            <div className="pass-wrap">
              <input
                type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPass(!showPass)}
              >
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <label className="check-row">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </label>

          <button
            type="submit"
            className="submit-btn"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Log in to EduTrack →"}
          </button>

          <p className="login-footer">
            EduTrack Academic Management System
          </p>
        </form>
      </main>
    </div>
  );
}
