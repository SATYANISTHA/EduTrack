
import { useState } from "react";
import "../Dashboard.css";

const navigation = {
  Admin: [
    ["▦", "Overview"],
    ["♙", "Students"],
    ["♧", "Teachers"],
    ["▤", "Courses"],
    ["◷", "Attendance"],
    ["▥", "Reports"],
  ],
  Teacher: [
    ["▦", "Overview"],
    ["♙", "My Students"],
    ["▤", "My Courses"],
    ["◷", "Attendance"],
    ["✎", "Assignments"],
    ["▥", "Marks & Reports"],
  ],
  Student: [
    ["▦", "Overview"],
    ["▤", "My Courses"],
    ["◷", "Attendance"],
    ["✎", "Assignments"],
    ["★", "Achievements"],
    ["▥", "My Results"],
  ],
};

const descriptions = {
  Students: "Manage student profiles, academic details and enrolments.",
  Teachers: "View and manage faculty information.",
  Courses: "Explore courses, subjects and course details.",
  Attendance: "Review attendance records and punctuality.",
  Reports: "View academic reports and performance summaries.",
  "My Students": "View students assigned to your classes.",
  "My Courses": "Explore your enrolled or assigned courses.",
  Assignments: "Track assignments, submissions and deadlines.",
  "Marks & Reports": "Review marks, grades and student performance.",
  Achievements: "Explore your academic and extracurricular achievements.",
  "My Results": "Review your examination results and grades.",
};

function DashboardLayout({ children, role = "Admin" }) {
  const [activePage, setActivePage] = useState("Overview");
  const [search, setSearch] = useState("");

  const links = navigation[role] || navigation.Admin;

  const isOverview = activePage === "Overview";

  return (
    <div className="dashboard-app">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand">
          <div className="dashboard-logo">E</div>
          <div>
            <h2>EduTrack</h2>
            <span>SMART CAMPUS</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="sidebar-navigation">
          {links.map(([icon, label]) => (
            <button
              key={label}
              className={`sidebar-link ${
                activePage === label ? "selected" : ""
              }`}
              onClick={() => setActivePage(label)}
            >
              <span className="sidebar-icon">{icon}</span>
              {label}
              {activePage === label && (
                <span className="active-indicator"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">✦</div>
            <strong>Need assistance?</strong>
            <p>We're here to help you.</p>
            <button onClick={() => alert("Help centre coming soon.")}>
              Get support →
            </button>
          </div>

          <button
            className="sidebar-link"
            onClick={() => alert("Settings coming soon.")}
          >
            <span className="sidebar-icon">⚙</span>
            Settings
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="topbar-title">
            <span>EDUTRACK / {role.toUpperCase()}</span>
            <h2>{activePage}</h2>
          </div>

          <div className="topbar-actions">
            <div className="topbar-search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search anything..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <button
              className="notification-button"
              title="Notifications"
              onClick={() => alert("You're all caught up!")}
            >
              ♧<span></span>
            </button>

            <div className="topbar-profile">
              <div className="profile-avatar">
                {role.charAt(0)}
              </div>
              <div>
                <strong>{role}</strong>
                <small>{role} account</small>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {isOverview ? (
            children
          ) : (
            <section
              style={{
                background: "#ffffff",
                borderRadius: "18px",
                padding: "30px",
                minHeight: "420px",
                boxShadow: "0 5px 25px rgba(30, 35, 90, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginBottom: "25px",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "15px",
                    background: "#eeeaff",
                    color: "#7059d8",
                    display: "grid",
                    placeItems: "center",
                    fontSize: "25px",
                  }}
                >
                  {links.find((item) => item[1] === activePage)?.[0] || "▦"}
                </div>

                <div>
                  <h2 style={{ margin: 0, color: "#202442" }}>
                    {activePage}
                  </h2>
                  <p style={{ margin: "6px 0 0", color: "#85899d" }}>
                    {descriptions[activePage] || "Explore this section of EduTrack."}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "18px",
                  marginBottom: "28px",
                }}
              >
                {[
                  ["Workspace", "Ready to explore"],
                  ["Account", role],
                  ["Section", activePage],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    style={{
                      padding: "22px",
                      background: "#f7f6ff",
                      borderRadius: "14px",
                      border: "1px solid #eeebff",
                    }}
                  >
                    <p
                      style={{
                        color: "#85899d",
                        fontSize: "13px",
                        margin: "0 0 10px",
                      }}
                    >
                      {label}
                    </p>
                    <strong style={{ color: "#282747", fontSize: "17px" }}>
                      {value}
                    </strong>
                  </div>
                ))}
              </div>

              <div
                style={{
                  background: "#fafaff",
                  border: "1px dashed #d8d2f5",
                  borderRadius: "14px",
                  padding: "35px 20px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "35px", marginBottom: "12px" }}>
                  ✨
                </div>
                <h3 style={{ color: "#292746", margin: "0 0 10px" }}>
                  {activePage} workspace
                </h3>
                <p
                  style={{
                    color: "#85899d",
                    maxWidth: "450px",
                    margin: "0 auto",
                    lineHeight: 1.7,
                  }}
                >
                  This section is ready for its next development stage.
                  Detailed records and interactive features will be added
                  as the project progresses.
                </p>
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
