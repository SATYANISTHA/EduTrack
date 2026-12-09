
import { useState, useEffect } from "react";
import API_URL from "./services/api";

import DashboardLayout from "./components/DashboardLayout";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import Login from "./pages/Login";

function App() {
  const [role, setRole] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((response) => response.json())
      .then((data) => console.log("Backend:", data))
      .catch((error) => console.error("Connection error:", error));
  }, []);

  const handleLogin = (data) => {
    if (!data || !data.role) {
      console.error("Login role is missing.");
      return;
    }

    const selectedRole = data.role.toLowerCase();

    const validRoles = ["admin", "teacher", "student"];

    if (!validRoles.includes(selectedRole)) {
      console.error("Invalid role:", selectedRole);
      return;
    }

    const formattedRole =
      selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);

    setRole(formattedRole);
  };

  const handleLogout = () => {
    setRole(null);
  };

  if (!role) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  return (
    <DashboardLayout role={role}>
      
<button
  onClick={handleLogout}
  style={{
    float: "right",
    padding: "13px 28px",
    background: "#e53945",
    color: "#ffffff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontSize: "15px",
    fontWeight: "700",
    boxShadow: "0 4px 12px rgba(229, 57, 69, 0.25)",
    marginBottom: "22px",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.background = "#c62828";
    e.currentTarget.style.transform = "translateY(-2px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.background = "#e53945";
    e.currentTarget.style.transform = "translateY(0)";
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
