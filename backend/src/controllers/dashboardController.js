const WasteLog = require("../models/WasteLog");
const User = require("../models/User");

// @route GET /api/v1/dashboard/stats
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    // Total images analyzed
    const totalScans = await WasteLog.countDocuments({ user: userId });

    // Breakdown by category
    const categoryBreakdown = await WasteLog.aggregate([
      { $match: { user: userId } },
      { $group: { _id: "$category", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Weekly trend (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const weeklyTrend = await WasteLog.aggregate([
      { $match: { user: userId, createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Average confidence score (model performance indicator)
    const avgConfidenceResult = await WasteLog.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, avgConfidence: { $avg: "$confidenceScore" } } },
    ]);
    const avgConfidence = avgConfidenceResult[0]?.avgConfidence || 0;

    // Recent activity
    const recentLogs = await WasteLog.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("category confidenceScore createdAt");

    res.json({
      totalScans,
      categoryBreakdown,
      weeklyTrend,
      avgConfidence: Math.round(avgConfidence * 100) / 100,
      recentLogs,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/v1/dashboard/tips
const getSustainabilityTips = async (req, res, next) => {
  const tips = [
    "Carry a reusable bag to avoid single-use plastic bags.",
    "Separate wet and dry waste at the source — it dramatically improves recycling efficiency.",
    "Compost kitchen scraps to reduce methane emissions from landfills.",
    "Donate working electronics instead of discarding them as e-waste.",
    "Buy products with minimal or recyclable packaging.",
    "Repair items before replacing them when possible.",
  ];
  res.json({ tips: tips.sort(() => 0.5 - Math.random()).slice(0, 3) });
};

module.exports = { getDashboardStats, getSustainabilityTips };
