import { useState, useEffect } from "react";
import API_URL from "./services/api";

import DashboardLayout from "./components/DashboardLayout";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Login from "./pages/Login";

function App() {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    const savedToken =
      sessionStorage.getItem("edutrack_token") ||
      localStorage.getItem("edutrack_token");

    if (!savedToken) {
      setCheckingSession(false);
      return;
    }

    fetch(`${API_URL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${savedToken}`,
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Session expired");
        }

        setUser(data.user);
        setRole(data.user.role);
      })
      .catch(() => {
        sessionStorage.removeItem("edutrack_token");
        localStorage.removeItem("edutrack_token");
      })
      .finally(() => {
        setCheckingSession(false);
      });
  }, []);

  const handleLogin = (data) => {
    if (!data || !data.token || !data.role) {
      return;
    }

    setUser(data.user);
    setRole(data.role);

    if (data.remember) {
      localStorage.setItem("edutrack_token", data.token);
      sessionStorage.removeItem("edutrack_token");
    } else {
      sessionStorage.setItem("edutrack_token", data.token);
      localStorage.removeItem("edutrack_token");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("edutrack_token");
    localStorage.removeItem("edutrack_token");

    setUser(null);
    setRole(null);
  };

  if (checkingSession) {
    return <p>Checking your session...</p>;
  }

  if (!role) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  return (
    <DashboardLayout role={role}>
      <button
        onClick={handleLogout}
        style={{
          padding: "10px 18px",
          background: "#5b4bdb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          margin: "10px",
        }}
      >
        ↪ Logout
      </button>

      {role === "Admin" && <AdminDashboard />}
      {role === "Teacher" && <TeacherDashboard />}
      {role === "Student" && <StudentDashboard />}
    </DashboardLayout>
  );
}

export default App;