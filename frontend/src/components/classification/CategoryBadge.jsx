import React from "react";
import { CATEGORIES } from "../../utils/constants";

/**
 * The app's signature visual element: a "sorting ticket" badge styled after
 * physical waste-stream tags used at materials recovery facilities —
 * a color swatch + mono code, with a dashed perforation edge.
 */
export default function CategoryBadge({ category, size = "md" }) {
  const meta = CATEGORIES[category] || { code: "???", color: "#999", bg: "#eee", stream: "" };
  const sizeClasses = size === "lg" ? "text-base px-4 py-2 gap-3" : "text-xs px-3 py-1.5 gap-2";

  return (
    <span
      className={`inline-flex items-center rounded-full border border-dashed font-mono font-medium ${sizeClasses}`}
      style={{ backgroundColor: meta.bg, borderColor: meta.color, color: meta.color }}
    >
      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }} />
      {category}
      <span className="opacity-60">· {meta.code}</span>
    </span>
  );
}
