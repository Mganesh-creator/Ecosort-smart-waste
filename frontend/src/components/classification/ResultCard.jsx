import React from "react";
import { Leaf } from "lucide-react";
import CategoryBadge from "./CategoryBadge";
import ConfidenceBar from "./ConfidenceBar";
import DisposalGuide from "./DisposalGuide";
import { CATEGORIES } from "../../utils/constants";

export default function ResultCard({ result }) {
  if (!result) return null;
  const meta = CATEGORIES[result.category];

  return (
    <div className="card p-6 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="label-eyebrow mb-2">Result</p>
          <CategoryBadge category={result.category} size="lg" />
          <p className="text-xs text-ink/45 mt-2 font-mono">Stream: {meta?.stream}</p>
        </div>
      </div>

      <ConfidenceBar score={result.confidenceScore} />

      <DisposalGuide
        instructions={result.disposalInstructions}
        suggestions={result.recyclingSuggestions}
      />

      <div className="rounded-card bg-moss-light border border-moss/20 p-4 flex gap-3">
        <Leaf className="w-5 h-5 text-moss shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-moss-deep mb-1">Environmental impact</p>
          <p className="text-sm text-ink/75 leading-relaxed">{result.environmentalImpact}</p>
        </div>
      </div>
    </div>
  );
}
