const { v4: uuidv4 } = require("uuid");
const ChatHistory = require("../models/ChatHistory");
const { answerWithRAG } = require("../services/ragService");

// @route POST /api/v1/chat/ask
// @body { question: string, sessionId?: string }
const askChatbot = async (req, res, next) => {
  try {
    const { question, sessionId } = req.body;

    if (!question || question.trim().length === 0) {
      return res.status(400).json({ message: "A question is required." });
    }

    const activeSessionId = sessionId || uuidv4();

    // Run RAG pipeline: retrieve relevant chunks + generate grounded answer
    const { answer, sources } = await answerWithRAG(question);

    // Persist conversation
    let chat = await ChatHistory.findOne({ user: req.user._id, sessionId: activeSessionId });
    if (!chat) {
      chat = await ChatHistory.create({
        user: req.user._id,
        sessionId: activeSessionId,
        messages: [],
      });
    }

    chat.messages.push({ role: "user", content: question });
    chat.messages.push({
      role: "assistant",
      content: answer,
      sources: sources.map((s) => s.title),
    });
    await chat.save();

    res.json({
      sessionId: activeSessionId,
      answer,
      sources,
    });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/v1/chat/history/:sessionId
const getChatHistory = async (req, res, next) => {
  try {
    const chat = await ChatHistory.findOne({
      user: req.user._id,
      sessionId: req.params.sessionId,
    });
    res.json(chat || { messages: [] });
  } catch (error) {
    next(error);
  }
};

module.exports = { askChatbot, getChatHistory };
