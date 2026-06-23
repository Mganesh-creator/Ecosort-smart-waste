import React from "react";
import { FileText } from "lucide-react";

export default function SourceCitation({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {sources.map((s, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-1 font-mono text-[11px] text-stream bg-stream/10 border border-stream/25 rounded-full px-2.5 py-1"
          title={s.snippet || s.title || s}
        >
          <FileText className="w-3 h-3" />
          {s.title || s}
        </span>
      ))}
    </div>
  );
}
