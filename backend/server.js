
const express = require("express");
const cors = require("cors");
const pool = require("./db");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

// Health API
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "EduTrack backend is running"
  });
});

// Database connection test
app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT current_database() AS database"
    );

    res.json({
      status: "Connected",
      database: result.rows[0].database
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      status: "Error",
      message: "Database connection failed"
    });
  }
});

app.listen(PORT, () => {
  console.log(`EduTrack backend running at http://localhost:${PORT}`);
});
