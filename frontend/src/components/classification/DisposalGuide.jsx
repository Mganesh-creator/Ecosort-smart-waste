import React from "react";
import { ClipboardList, Recycle as RecycleIcon } from "lucide-react";

export default function DisposalGuide({ instructions, suggestions = [] }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold text-ink mb-1.5">
          <ClipboardList className="w-4 h-4 text-stream" /> How to dispose
        </p>
        <p className="text-sm text-ink/75 leading-relaxed">{instructions}</p>
      </div>

      {suggestions.length > 0 && (
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold text-ink mb-1.5">
            <RecycleIcon className="w-4 h-4 text-stream" /> Recycling suggestions
          </p>
          <ul className="space-y-1.5">
            {suggestions.map((tip, i) => (
              <li key={i} className="text-sm text-ink/75 leading-relaxed flex gap-2">
                <span className="text-stream mt-1.5 w-1 h-1 rounded-full bg-stream shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
