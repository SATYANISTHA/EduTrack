# EduTrack – Student Management System

EduTrack is a web-based student management system designed to help educational institutions manage student information, academic activities, courses, and performance through a centralized platform.

## Project Overview

EduTrack provides separate dashboard interfaces for Admin, Teachers, and Students. It uses a React frontend, Node.js and Express backend, and PostgreSQL database.

## Technologies Used

### Frontend
- React.js
- JavaScript
- Vite
- CSS

### Backend
- Node.js
- Express.js
- REST API

### Database
- PostgreSQL

## Main Modules

- Login Interface
- Admin Dashboard
- Teacher Dashboard
- Student Dashboard
- Student Management
- Course Management
- Database Management

## Database Structure

The project currently includes five core database tables:

1. Users
2. Students
3. Teachers
4. Courses
5. Enrolments

## Project Folder Structure

```text
EduTrack/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── schema.sql
│   ├── .env
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=edutrack
DB_PASSWORD=your_postgresql_password
DB_PORT=5432
```

Start the backend:

```bash
node server.js
```

Backend URL: `http://localhost:5000`

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/db-test` | Test database connection |

## Project Status

Development is in progress. The frontend, backend server, PostgreSQL database, five core tables, and initial API integration have been set up.

## Developer

EduTrack – Student Management System

Academic Project – BCA
