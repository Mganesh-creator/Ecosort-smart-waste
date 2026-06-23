const express = require("express");
const { getDashboardStats, getSustainabilityTips } = require("../controllers/dashboardController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/stats", protect, getDashboardStats);
router.get("/tips", protect, getSustainabilityTips);

module.exports = router;
