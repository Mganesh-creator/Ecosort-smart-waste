const mongoose = require("mongoose");

const wasteLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    imageBase64: { type: String, required: true }, // data URI, stored directly (free-tier friendly)
    category: {
      type: String,
      enum: ["Plastic", "Paper", "Glass", "Metal", "Organic", "E-Waste"],
      required: true,
    },
    confidenceScore: { type: Number, required: true }, // 0 - 1
    disposalInstructions: { type: String, required: true },
    recyclingSuggestions: [{ type: String }],
    environmentalImpact: { type: String, required: true },
    modelUsed: { type: String, default: "huggingface-image-classification" },
  },
  { timestamps: true }
);

wasteLogSchema.index({ user: 1, createdAt: -1 });
wasteLogSchema.index({ category: 1 });

module.exports = mongoose.model("WasteLog", wasteLogSchema);
