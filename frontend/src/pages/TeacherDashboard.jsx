
import "../Dashboard.css";

const tasks = [
  ["Web Technology", "Upload practical marks", "Today", "urgent"],
  ["Data Structures", "Review student assignments", "Tomorrow", "normal"],
  ["Java Programming", "Prepare class notes", "12 Dec", "normal"],
];

const students = [
  ["AS", "Ananya Sahoo", "BCA", "92%", "Excellent"],
  ["RK", "Rahul Kumar", "BCA", "86%", "Good"],
  ["PM", "Priya Mishra", "BCA", "96%", "Excellent"],
  ["SD", "Suman Das", "BCA", "72%", "Average"],
];

function TeacherDashboard() {
  return (
    <div className="dashboard-page">
      <div className="welcome-banner teacher-banner">
        <div>
          <span className="banner-label">TEACHER WORKSPACE</span>
          <h1>Hello, Teacher! 👋</h1>
          <p>Inspire your students. Track progress. Make every class count.</p>
          <button onClick={() => alert("Attendance entry will be connected next.")}>
            Take Attendance <span>→</span>
          </button>
        </div>
        <div className="banner-decoration">✎</div>
      </div>

      <div className="section-heading">
        <div>
          <h2>Your Teaching Overview</h2>
          <p>Here's your academic activity summary.</p>
        </div>
        <span className="date-chip">● This semester</span>
      </div>

      <div className="stats-grid">
        {[
          ["▤", "Assigned Courses", "5", "purple"],
          ["♙", "Total Students", "186", "blue"],
          ["◷", "Average Attendance", "91%", "green"],
          ["✎", "Pending Assignments", "12", "orange"],
        ].map(([icon, title, value, color]) => (
          <div className="stat-card" key={title}>
            <div className={`stat-icon ${color}`}>{icon}</div>
            <span className="stat-title">{title}</span>
            <div className="stat-bottom">
              <strong>{value}</strong>
              <span className="stat-change">Active</span>
            </div>
            <small>Current semester overview</small>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>My Courses</h3>
              <p>Your currently assigned subjects</p>
            </div>
            <span className="panel-tag">5 courses</span>
          </div>

          <div className="course-list">
            {[
              ["💻", "Web Technology", "BCA • Semester 2", "purple"],
              ["📘", "Data Structures", "BCA • Semester 2", "blue"],
              ["☕", "Java Programming", "BCA • Semester 2", "orange"],
            ].map(([icon, name, details, color]) => (
              <div className="course-item" key={name}>
                <div className={`course-icon ${color}`}>{icon}</div>
                <div className="course-details">
                  <strong>{name}</strong>
                  <span>{details}</span>
                </div>
                <button className="round-arrow" onClick={() => alert(`${name} details coming soon.`)}>→</button>
              </div>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Upcoming Tasks</h3>
              <p>Things that need your attention</p>
            </div>
          </div>

          <div className="task-list">
            {tasks.map(([course, task, date, status]) => (
              <div className="task-item" key={task}>
                <div className="task-marker"></div>
                <div className="task-details">
                  <strong>{task}</strong>
                  <span>{course}</span>
                  <small>{date}</small>
                </div>
                <span className={`task-status ${status}`}>
                  {status === "urgent" ? "Priority" : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="panel activity-panel">
        <div className="panel-heading">
          <div>
            <h3>Student Performance</h3>
            <p>A quick look at your students</p>
          </div>
          <button className="text-action" onClick={() => alert("Full student report coming soon.")}>
            View reports →
          </button>
        </div>

        <div className="table-scroll">
          <table className="student-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Course</th>
                <th>Attendance</th>
                <th>Performance</th>
              </tr>
            </thead>
            <tbody>
              {students.map(([initials, name, course, attendance, performance]) => (
                <tr key={name}>
                  <td>
                    <div className="table-person">
                      <span className="mini-avatar">{initials}</span>
                      <strong>{name}</strong>
                    </div>
                  </td>
                  <td>{course}</td>
                  <td><strong>{attendance}</strong></td>
                  <td><span className={`performance-pill ${performance.toLowerCase()}`}>{performance}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default TeacherDashboard;
