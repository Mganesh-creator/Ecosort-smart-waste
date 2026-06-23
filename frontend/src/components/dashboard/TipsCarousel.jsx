import React, { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

export default function TipsCarousel({ tips = [] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (tips.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % tips.length), 6000);
    return () => clearInterval(id);
  }, [tips]);

  if (!tips.length) return null;

  return (
    <div className="card p-5 bg-gold-light border-gold/30">
      <p className="flex items-center gap-2 label-eyebrow text-ink/60 mb-2">
        <Sparkles className="w-3.5 h-3.5" /> Sustainability tip
      </p>
      <p className="text-sm text-ink/80 leading-relaxed min-h-[40px]">{tips[index]}</p>
      <div className="flex gap-1.5 mt-3">
        {tips.map((_, i) => (
          <span key={i} className={`h-1 rounded-full transition-all ${i === index ? "w-5 bg-gold" : "w-1.5 bg-mist"}`} />
        ))}
      </div>
    </div>
  );
}
