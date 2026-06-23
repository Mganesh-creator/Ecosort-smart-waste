const express = require("express");
const { askChatbot, getChatHistory } = require("../controllers/chatController");
const { protect } = require("../middleware/authMiddleware");
const { aiLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

router.post("/ask", protect, aiLimiter, askChatbot);
router.get("/history/:sessionId", protect, getChatHistory);

module.exports = router;
