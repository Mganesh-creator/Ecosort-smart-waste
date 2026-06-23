import React, { useState, useRef, useEffect } from "react";
import ChatBubble from "./ChatBubble";
import ChatInput from "./ChatInput";
import { askChatbot } from "../../services/chatService";

const SUGGESTIONS = [
  "How do I recycle plastic?",
  "What is e-waste?",
  "How should batteries be disposed?",
  "What items belong in recycling bins?",
];

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi, I'm the EcoSort sustainability assistant. Ask me anything about recycling, waste disposal, or e-waste — I'll answer using our waste management knowledge base.",
      sources: [],
    },
  ]);
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (question) => {
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: question }]);
    setLoading(true);
    try {
      const data = await askChatbot(question, sessionId);
      setSessionId(data.sessionId);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.answer, sources: data.sources },
      ]);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't reach the chatbot. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card flex flex-col h-[600px]">
      <div className="px-5 py-4 border-b border-mist">
        <p className="label-eyebrow">Sustainability assistant</p>
        <p className="font-display text-lg">Ask EcoSort</p>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
        {messages.map((m, i) => (
          <ChatBubble key={i} role={m.role} content={m.content} sources={m.sources} />
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-ink/40 text-sm pl-11">
            <span className="w-1.5 h-1.5 rounded-full bg-moss animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-moss animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-moss animate-bounce" />
          </div>
        )}
        {error && <p className="text-sm text-clay pl-11">{error}</p>}
        <div ref={bottomRef} />
      </div>

      {messages.length === 1 && (
        <div className="px-5 pb-2 flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="text-xs font-mono border border-mist rounded-full px-3 py-1.5 text-ink/60 hover:border-moss hover:text-moss transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="px-5 pb-5">
        <ChatInput onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}
