const WasteLog = require("../models/WasteLog");
const User = require("../models/User");
const { classifyWasteImage } = require("../services/aiClassificationService");
const { getDisposalInfo } = require("../services/disposalMappingService");

// @route POST /api/v1/waste/classify
// @desc  Upload an image, classify it, return disposal/recycling info, save to DB
const classifyWaste = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided." });
    }

    // 1. Run AI classification
    const { category, confidenceScore, rawLabel } = await classifyWasteImage(req.file.buffer);

    // 2. Enrich with disposal/recycling knowledge
    const disposalInfo = getDisposalInfo(category);

    // 3. Persist to MongoDB (image stored as base64 data URI)
    const imageBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const wasteLog = await WasteLog.create({
      user: req.user._id,
      imageBase64,
      category,
      confidenceScore,
      disposalInstructions: disposalInfo.disposalInstructions,
      recyclingSuggestions: disposalInfo.recyclingSuggestions,
      environmentalImpact: disposalInfo.environmentalImpact,
      modelUsed: process.env.HF_IMAGE_MODEL,
    });

    // 4. Increment user's scan count
    await User.findByIdAndUpdate(req.user._id, { $inc: { totalScans: 1 } });

    // 5. Respond
    res.status(201).json({
      id: wasteLog._id,
      category,
      confidenceScore,
      rawLabel,
      disposalInstructions: disposalInfo.disposalInstructions,
      recyclingSuggestions: disposalInfo.recyclingSuggestions,
      environmentalImpact: disposalInfo.environmentalImpact,
      createdAt: wasteLog.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/v1/waste/history
const getWasteHistory = async (req, res, next) => {
  try {
    const logs = await WasteLog.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .select("-imageBase64"); // exclude heavy field from list view

    res.json(logs);
  } catch (error) {
    next(error);
  }
};

module.exports = { classifyWaste, getWasteHistory };
