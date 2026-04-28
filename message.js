// === routes/message.js ===
const express = require("express");
const router  = express.Router();
const protect = require("../middleware/auth");
const Message = require("../models/Message");
const Session = require("../models/Session");

// All routes below are protected
router.use(protect);

// ─────────────────────────────────────────
// POST /api/messages
// Body: { sessionId, content, role }
// ─────────────────────────────────────────
router.post("/", async (req, res) => {
  const { sessionId, content, role } = req.body;

  if (!sessionId || !content) {
    return res.status(400).json({ error: "sessionId and content are required." });
  }

  try {
    // Verify the session belongs to this user
    const session = await Session.findOne({ _id: sessionId, userId: req.user.id });
    if (!session) {
      return res.status(404).json({ error: "Session not found or access denied." });
    }

    const message = await Message.create({
      sessionId,
      userId:  req.user.id,
      content,
      role: role || "user",
    });

    return res.status(201).json({
      message: "Message saved.",
      data: message,
    });
  } catch (err) {
    console.error("Add message error:", err.message);
    return res.status(500).json({ error: "Server error while saving message." });
  }
});

// ─────────────────────────────────────────
// GET /api/messages/:sessionId
// Returns all messages for a given session
// ─────────────────────────────────────────
router.get("/:sessionId", async (req, res) => {
  try {
    // Verify the session belongs to this user
    const session = await Session.findOne({
      _id:    req.params.sessionId,
      userId: req.user.id,
    });

    if (!session) {
      return res.status(404).json({ error: "Session not found or access denied." });
    }

    const messages = await Message.find({ sessionId: req.params.sessionId }).sort({
      createdAt: 1,
    });

    return res.json({ messages });
  } catch (err) {
    console.error("Get messages error:", err.message);
    return res.status(500).json({ error: "Server error while fetching messages." });
  }
});

module.exports = router;
