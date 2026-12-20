# EduTrack – Student Management and Academic Tracking System

A web-based academic management platform designed to organize student information, attendance, courses, assignments, and academic performance through dedicated dashboards.

## 1. Project Overview

EduTrack is designed to provide a centralized platform for educational institutions. It aims to simplify academic administration and improve access to student information for administrators, teachers, and students.

## 2. Problem Statement

Traditional student management often involves maintaining academic records, attendance, assignments, and examination results manually. This can lead to duplicated information, time consumption, and difficulties in tracking student progress.

EduTrack aims to address these challenges through a centralized digital management system.

## 3. Project Objectives

- Digitize student information management.
- Simplify attendance tracking.
- Organize courses and assignments.
- Maintain academic performance records.
- Provide role-specific dashboards.
- Improve access to academic information.
- Support organized academic reporting.

## 4. User Roles

**Admin**
- Manage students and teachers.
- Manage courses and enrolments.
- Monitor academic activities.

**Teacher**
- View student information.
- Record attendance.
- Manage assignments.
- Enter marks and grades.

**Student**
- View personal academic information.
- Check attendance.
- View courses and assignments.
- Access academic performance information.

## 5. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js |
| Frontend tooling | Vite |
| Styling | CSS |
| Backend | Node.js |
| Backend framework | Express.js |
| Database | PostgreSQL |
| API communication | REST API |
| Version control | Git and GitHub |

## 6. Main Features and Current Implementation

- Login interface with Admin, Teacher, and Student selection.
- Admin dashboard interface.
- Teacher dashboard interface.
- Student dashboard interface.
- Reusable dashboard layout and sidebar navigation.
- Responsive styling foundation.
- Express backend health endpoint.
- PostgreSQL database connection.
- Core database tables.

**Development note:** The login currently uses demonstration logic. Real authentication, role-based permissions, and complete data-driven management features are not yet implemented.

## 7. Repository Structure

```text
EduTrack/
│
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── schema.sql
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── Dashboard.css
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   └── week-2/
│
├── wireframes/
│
├── ui-design/
│
├── .gitignore
└── README.md
```

## 8. Database

The PostgreSQL database is named `edutrack`.

The current core schema contains:

1. Users
2. Students
3. Teachers
4. Courses
5. Enrolments

Database planning, relationships, and supporting documentation are available in `docs/week-2/`.

## 9. Installation and Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code

### Step 1: Clone the repository

```bash
git clone https://github.com/SATYANISTHA/EduTrack.git
cd EduTrack
```

### Step 2: Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=edutrack
DB_PASSWORD=YOUR_POSTGRES_PASSWORD
DB_PORT=5432
```

Replace the password placeholder with your own PostgreSQL password.

Start the backend:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### Step 3: Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## 10. API Testing

The following endpoints are available:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/db-test` | Test PostgreSQL connection |

## 11. Project Development Progress

### Week 1 – Planning and Initial UI Design
- Requirement identification.
- Project planning.
- Login and dashboard design.
- Initial project structure.

### Week 2 – Documentation and Wireframes
- User workflows.
- Database table planning.
- ER diagram.
- REST API planning.
- Six additional wireframes.
- UI design documentation.

### Week 3 – Frontend and Backend Foundation
- React and Vite setup.
- Login interface.
- Admin, Teacher, and Student dashboard shells.
- Reusable navigation layout.
- Express backend setup.
- Backend health API.
- PostgreSQL connection.
- Core database schema.
- Frontend and backend integration testing.
- GitHub source code upload.

## 12. Future Enhancements

- Complete authentication and role-based access.
- Student and teacher management.
- Attendance management.
- Assignment and marks management.
- Academic reports.
- Student performance prediction.
- Attendance analytics.
- Gamification.
- AI-powered chatbot.
- Parent dashboard.
- Personalized learning goals.

## 13. Project Status

**Current Stage:** Week 3 – Frontend and Backend Foundation.

The frontend, backend, and PostgreSQL connection have been tested locally. Further development and deployment remain ongoing.

---
## Live Demo

EduTrack Frontend: https://edu-track-one-rust.vercel.app

Note: The frontend is deployed. Backend and database currently run locally.

**EduTrack – Making Student Management Smarter and Simpler.**

## Week 4 – Authentication and Role-Based Access

### Features Implemented
- Admin, Teacher, and Student login
- Password hashing using bcrypt
- JWT-based authentication
- Token verification middleware
- Role-based access control
- Admin-only user creation
- User profile API
- Remember Me functionality
- Logout functionality
- Frontend and backend integration
- Role mismatch protection

### Testing
- Successful Admin login
- Successful Teacher login
- Successful Student login
- Invalid password test
- Empty login fields test
- Unauthorized profile access test
- Admin-only API access test
- Role mismatch test
- Session persistence after refresh

### Technologies Used
- React
- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JSON Web Token (JWT)