
import "../Dashboard.css";

const stats = [
  { icon: "♙", title: "Total Students", value: "1,248", change: "+12.8%", color: "purple" },
  { icon: "♧", title: "Total Teachers", value: "64", change: "+4.2%", color: "blue" },
  { icon: "▤", title: "Active Courses", value: "32", change: "+8.5%", color: "orange" },
  { icon: "◷", title: "Attendance Rate", value: "94.6%", change: "+2.4%", color: "green" },
];

const activities = [
  ["👩‍🎓", "New student registration", "A new student joined BCA", "10 min ago"],
  ["👨‍🏫", "Teacher profile updated", "Teacher information was updated", "35 min ago"],
  ["📚", "New course added", "Web Technology course added", "1 hour ago"],
  ["📊", "Monthly report generated", "Academic report is ready", "2 hours ago"],
];

const bars = [48, 68, 56, 82, 64, 92, 75, 100, 72, 88, 65, 95];

function AdminDashboard() {
  return (
    <div className="dashboard-page">
      <div className="welcome-banner admin-banner">
        <div>
          <span className="banner-label">ADMIN CONTROL CENTRE</span>
          <h1>Welcome back, Admin! 👋</h1>
          <p>Here's what's happening across your institution today.</p>
          <button onClick={() => alert("Student management will be connected next.")}>
            Manage Students <span>→</span>
          </button>
        </div>
        <div className="banner-decoration">✦</div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Institution Overview</h2>
          <p>Your academic performance at a glance.</p>
        </div>
        <span className="date-chip">● Live overview</span>
      </div>

      <div className="stats-grid">
        {stats.map((item) => (
          <div className="stat-card" key={item.title}>
            <div className={`stat-icon ${item.color}`}>{item.icon}</div>
            <span className="stat-title">{item.title}</span>
            <div className="stat-bottom">
              <strong>{item.value}</strong>
              <span className="stat-change">{item.change}</span>
            </div>
            <small>↑ Compared with last month</small>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Student Enrolment</h3>
              <p>Monthly enrolment overview</p>
            </div>
            <span className="panel-tag">2026</span>
          </div>

          <div className="chart-summary">
            <strong>1,248</strong>
            <span>Students registered</span>
          </div>

          <div className="bar-chart">
            {bars.map((height, index) => (
              <div className="bar-column" key={index}>
                <div
                  className="bar"
                  style={{ height: `${height}%` }}
                  title={`${height}%`}
                ></div>
                <small>{["J","F","M","A","M","J","J","A","S","O","N","D"][index]}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Department Overview</h3>
              <p>Students by department</p>
            </div>
          </div>

          <div className="department-list">
            {[
              ["BCA", 72, "purple"],
              ["BBA", 58, "blue"],
              ["B.Com", 45, "orange"],
              ["BA", 36, "green"],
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
      </div>

      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Activities</h3>
            <p>Latest updates from your institution</p>
          </div>
          <button className="text-action" onClick={() => alert("All activities will be available here.")}>
            View all →
          </button>
        </div>

        <div className="activity-list">
          {activities.map(([icon, title, description, time]) => (
            <div className="activity-item" key={title}>
              <div className="activity-icon">{icon}</div>
              <div className="activity-description">
                <strong>{title}</strong>
                <span>{description}</span>
              </div>
              <time>{time}</time>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
