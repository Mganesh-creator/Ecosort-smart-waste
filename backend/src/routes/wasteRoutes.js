const express = require("express");
const { classifyWaste, getWasteHistory } = require("../controllers/wasteController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { aiLimiter } = require("../middleware/rateLimiter");

const router = express.Router();

router.post("/classify", protect, aiLimiter, upload.single("image"), classifyWaste);
router.get("/history", protect, getWasteHistory);

module.exports = router;
