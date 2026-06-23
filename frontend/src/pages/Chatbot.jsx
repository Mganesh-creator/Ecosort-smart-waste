import React from "react";
import ChatWindow from "../components/chatbot/ChatWindow";

export default function Chatbot() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <p className="label-eyebrow mb-2">RAG-powered chatbot</p>
      <h1 className="text-3xl mb-8">Ask about sustainability</h1>
      <ChatWindow />
    </div>
  );
}
