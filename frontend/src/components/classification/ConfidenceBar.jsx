import React from "react";

export default function ConfidenceBar({ score }) {
  const pct = Math.round(score * 100);
  const tone = pct > 80 ? "bg-moss" : pct > 50 ? "bg-gold" : "bg-clay";
  const label = pct > 80 ? "High confidence" : pct > 50 ? "Moderate confidence" : "Low confidence — verify manually";

  return (
    <div>
      <div className="flex justify-between items-baseline mb-1.5">
        <span className="label-eyebrow">Confidence</span>
        <span className="font-mono text-sm font-semibold text-ink">{pct}%</span>
      </div>
      <div className="w-full bg-mist rounded-full h-2 overflow-hidden">
        <div className={`h-2 rounded-full ${tone} transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs text-ink/50 mt-1">{label}</p>
    </div>
  );
}
