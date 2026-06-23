import React from "react";
import { Eye, ShieldCheck, Lock, Scale } from "lucide-react";

const PRINCIPLES = [
  {
    icon: Scale,
    title: "Fairness",
    desc: "The classification model is evaluated across diverse waste images so no single category is systematically under- or over-predicted.",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "Every result shows its confidence score and the chatbot cites its sources — you always see how confident the system is, not just its answer.",
  },
  {
    icon: Lock,
    title: "Privacy",
    desc: "Images are tied only to your authenticated account, never shared publicly, and you can review your full scan history at any time.",
  },
  {
    icon: ShieldCheck,
    title: "Explainability",
    desc: "Disposal guidance is grounded in a documented knowledge base, not a black box — the same source material is open in the repository.",
  },
];

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <p className="label-eyebrow mb-2">About the project</p>
      <h1 className="text-3xl mb-5">EcoSort AI</h1>
      <p className="text-ink/65 leading-relaxed mb-10 max-w-2xl">
        EcoSort AI is a smart waste segregation assistant built for the IBM SkillsBuild
        AI for Sustainability Internship. It combines image classification with a
        retrieval-augmented chatbot to help people sort waste correctly — supporting
        SDG 12 (Responsible Consumption & Production) and SDG 13 (Climate Action).
      </p>

      <p className="label-eyebrow mb-5">Responsible AI principles</p>
      <div className="grid sm:grid-cols-2 gap-5">
        {PRINCIPLES.map((p) => (
          <div key={p.title} className="card p-6">
            <div className="w-10 h-10 rounded-card bg-moss-light text-moss flex items-center justify-center mb-4">
              <p.icon className="w-5 h-5" />
            </div>
            <p className="font-display text-lg mb-1.5">{p.title}</p>
            <p className="text-sm text-ink/60 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
