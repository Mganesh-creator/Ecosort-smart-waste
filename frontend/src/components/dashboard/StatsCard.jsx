import React from "react";

const ACCENTS = {
  moss: "bg-moss-light text-moss",
  stream: "bg-stream-light text-stream",
  clay: "bg-clay-light text-clay",
  gold: "bg-gold-light text-gold",
};

export default function StatsCard({ icon: Icon, label, value, accent = "moss" }) {
  return (
    <div className="card p-5 flex items-start gap-4">
      <div className={`w-10 h-10 rounded-card flex items-center justify-center ${ACCENTS[accent] || ACCENTS.moss}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <p className="font-mono text-2xl font-semibold text-ink leading-none">{value}</p>
        <p className="label-eyebrow mt-1.5">{label}</p>
      </div>
    </div>
  );
}
