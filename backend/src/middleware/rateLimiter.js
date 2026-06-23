const rateLimit = require("express-rate-limit");

// Generous general limiter
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { message: "Too many requests, please try again later." },
});

// Stricter limiter for AI-heavy endpoints (classification, chat)
const aiLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 30,
  message: { message: "Too many AI requests, please slow down." },
});

module.exports = { generalLimiter, aiLimiter };
