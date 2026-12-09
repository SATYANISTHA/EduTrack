
import "../Dashboard.css";

function StudentDashboard() {
  return (
    <div className="dashboard-page">
      <div className="welcome-banner student-banner">
        <div>
          <span className="banner-label">YOUR LEARNING JOURNEY</span>
          <h1>Welcome back, Student! 🎓</h1>
          <p>Every small step brings you closer to your goals. Keep going!</p>
          <button onClick={() => alert("Your academic progress will open here.")}>
            Explore My Progress <span>→</span>
          </button>
        </div>
        <div className="banner-decoration">★</div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Your Academic Overview</h2>
          <p>Stay focused on your learning goals.</p>
        </div>
        <span className="date-chip">● Semester 2</span>
      </div>

      <div className="stats-grid">
        {[
          ["◷", "Attendance", "92%", "purple"],
          ["★", "Overall Grade", "A", "blue"],
          ["✎", "Assignments", "8/10", "orange"],
          ["🏆", "Achievements", "6", "green"],
        ].map(([icon, title, value, color]) => (
          <div className="stat-card" key={title}>
            <div className={`stat-icon ${color}`}>{icon}</div>
            <span className="stat-title">{title}</span>
            <div className="stat-bottom">
              <strong>{value}</strong>
              <span className="stat-change">On track</span>
            </div>
            <small>Your current semester</small>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>My Learning Progress</h3>
              <p>Track your academic journey</p>
            </div>
            <span className="panel-tag">This semester</span>
          </div>

          <div className="learning-progress">
            {[
              ["Web Technology", 85, "purple"],
              ["Data Structures", 72, "blue"],
              ["Operating Systems", 90, "green"],
              ["Java Programming", 65, "orange"],
            ].map(([name, value, color]) => (
              <div className="department-item" key={name}>
                <div className="department-label">
                  <strong>{name}</strong>
                  <span>{value}%</span>
                </div>
                <div className="progress-track">
                  <div className={`progress-value ${color}`} style={{ width: `${value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Attendance Summary</h3>
              <p>Your attendance this semester</p>
            </div>
          </div>

          <div className="attendance-circle">
            <div className="attendance-inner">
              <strong>92%</strong>
              <span>Attendance</span>
            </div>
          </div>
          <p className="attendance-note">Great work! You're maintaining a good attendance record.</p>
        </section>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Upcoming Assignments</h3>
              <p>Stay ahead of your deadlines</p>
            </div>
          </div>

          <div className="task-list">
            {[
              ["Web Technology Practical", "Submit your HTML project", "11 Dec", "urgent"],
              ["Java Programming", "Complete OOP assignment", "13 Dec", "normal"],
              ["Data Structures", "Prepare practical file", "15 Dec", "normal"],
            ].map(([name, details, date, status]) => (
              <div className="task-item" key={name}>
                <div className="task-marker"></div>
                <div className="task-details">
                  <strong>{name}</strong>
                  <span>{details}</span>
                  <small>Due: {date}</small>
                </div>
                <span className={`task-status ${status}`}>
                  {status === "urgent" ? "Due soon" : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>My Achievements</h3>
              <p>Celebrate your progress</p>
            </div>
          </div>

          <div className="achievement-grid">
            <div className="achievement-item">
              <span>🏆</span>
              <strong>Top Performer</strong>
              <small>Academic excellence</small>
            </div>
            <div className="achievement-item">
              <span>🔥</span>
              <strong>Consistency</strong>
              <small>Regular learning</small>
            </div>
            <div className="achievement-item">
              <span>⭐</span>
              <strong>Goal Getter</strong>
              <small>Goals completed</small>
            </div>
            <div className="achievement-item">
              <span>📚</span>
              <strong>Book Lover</strong>
              <small>Learning dedication</small>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default StudentDashboard;
