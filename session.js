// === routes/session.js ===
const express = require("express");
const router  = express.Router();
const protect = require("../middleware/auth");
const Session = require("../models/Session");

// All routes below are protected
router.use(protect);

// ─────────────────────────────────────────
// POST /api/sessions
// Body: { title }
// ─────────────────────────────────────────
router.post("/", async (req, res) => {
  const { title } = req.body;

  try {
    const session = await Session.create({
      userId: req.user.id,
      title:  title || "Untitled Session",
    });

    return res.status(201).json({
      message: "Session created.",
      session,
    });
  } catch (err) {
    console.error("Create session error:", err.message);
    return res.status(500).json({ error: "Server error while creating session." });
  }
});

// ─────────────────────────────────────────
// GET /api/sessions
// Returns all sessions for the logged-in user
// ─────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user.id }).sort({ createdAt: -1 });

    return res.json({ sessions });
  } catch (err) {
    console.error("Get sessions error:", err.message);
    return res.status(500).json({ error: "Server error while fetching sessions." });
  }
});

// ─────────────────────────────────────────
// GET /api/sessions/:id
// Returns a single session by ID
// ─────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, userId: req.user.id });
    if (!session) {
      return res.status(404).json({ error: "Session not found." });
    }

    return res.json({ session });
  } catch (err) {
    console.error("Get session error:", err.message);
    return res.status(500).json({ error: "Server error while fetching session." });
  }
});

module.exports = router;
