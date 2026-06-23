const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    sources: [{ type: String }],
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const chatHistorySchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    sessionId: { type: String, required: true },
    messages: [messageSchema],
  },
  { timestamps: true }
);

chatHistorySchema.index({ user: 1, sessionId: 1 });

module.exports = mongoose.model("ChatHistory", chatHistorySchema);
