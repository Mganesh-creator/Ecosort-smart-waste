import React from "react";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/80 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p className="font-display text-paper">EcoSort AI</p>
        <p className="text-paper/50 text-center">
          Built for the IBM SkillsBuild AI for Sustainability Internship — aligned with SDG 12 (Responsible Consumption & Production) and SDG 13 (Climate Action)
        </p>
      </div>
    </footer>
  );
}
