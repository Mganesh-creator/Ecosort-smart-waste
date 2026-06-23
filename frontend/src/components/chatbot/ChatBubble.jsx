import React from "react";
import { Sprout, User } from "lucide-react";
import SourceCitation from "./SourceCitation";

export default function ChatBubble({ role, content, sources }) {
  const isUser = role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isUser ? "bg-ink text-paper" : "bg-moss text-paper"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sprout className="w-4 h-4" />}
      </div>
      <div className={`max-w-[75%] ${isUser ? "items-end" : "items-start"} flex flex-col`}>
        <div
          className={`rounded-card px-4 py-2.5 text-sm leading-relaxed ${
            isUser ? "bg-ink text-paper" : "bg-surface border border-mist text-ink"
          }`}
        >
          {content}
        </div>
        {!isUser && <SourceCitation sources={sources} />}
      </div>
    </div>
  );
}
