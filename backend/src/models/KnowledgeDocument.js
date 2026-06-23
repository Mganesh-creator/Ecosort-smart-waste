const mongoose = require("mongoose");

const knowledgeDocumentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    sourceType: { type: String, enum: ["pdf", "text", "url"], required: true },
    filePath: { type: String },
    chunkCount: { type: Number, default: 0 },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("KnowledgeDocument", knowledgeDocumentSchema);
