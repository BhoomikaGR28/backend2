// === server.js ===
require("dotenv").config();
const express = require("express");
const connectDB = require("./db");

const authRoutes    = require("./routes/auth");
const sessionRoutes = require("./routes/session");
const messageRoutes = require("./routes/message");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "🧠 Cognitive AI Backend is running" });
});

// Routes
app.use("/api/auth",     authRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/messages", messageRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
