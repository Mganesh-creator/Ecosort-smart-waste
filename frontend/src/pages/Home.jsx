import React from "react";
import { Link } from "react-router-dom";
import { ScanLine, MessageCircleHeart, LayoutDashboard, ArrowRight } from "lucide-react";
import { CATEGORIES, SDG_INFO } from "../utils/constants";
import CategoryBadge from "../components/classification/CategoryBadge";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 pt-16 pb-12 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="label-eyebrow mb-4">SDG 12 · SDG 13 — IBM SkillsBuild</p>
          <h1 className="text-4xl md:text-5xl leading-[1.1] mb-5">
            Sort it right<br />the first time.
          </h1>
          <p className="text-ink/65 text-lg leading-relaxed mb-7 max-w-md">
            Photograph any item of waste. EcoSort AI identifies what it is, where it belongs,
            and why it matters — backed by a chatbot trained on real waste management guidance.
          </p>
          <div className="flex gap-3">
            <Link to="/classify" className="btn-primary flex items-center gap-2">
              Classify waste <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/chatbot" className="btn-secondary">Ask the assistant</Link>
          </div>
        </div>

        <div className="card p-6">
          <p className="label-eyebrow mb-4">The six sorting streams</p>
          <div className="flex flex-wrap gap-2.5">
            {Object.keys(CATEGORIES).map((cat) => (
              <CategoryBadge key={cat} category={cat} />
            ))}
          </div>
          <p className="text-sm text-ink/55 mt-5 leading-relaxed">
            Every classification is mapped to a real disposal stream — dry recyclable, compost,
            or hazardous handling — so the guidance you get is something you can actually act on.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <p className="label-eyebrow mb-6">What it does</p>
        <div className="grid md:grid-cols-3 gap-5">
          <FeatureCard
            icon={ScanLine}
            title="Identify"
            desc="Upload a photo and get the waste category, confidence score, and environmental impact in seconds."
          />
          <FeatureCard
            icon={MessageCircleHeart}
            title="Ask"
            desc="A retrieval-grounded chatbot answers sustainability questions and cites its sources."
          />
          <FeatureCard
            icon={LayoutDashboard}
            title="Track"
            desc="A personal dashboard shows what you've sorted, how often, and where it's heading."
          />
        </div>
      </section>

      {/* SDG alignment */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <p className="label-eyebrow mb-6">Built around</p>
        <div className="grid md:grid-cols-2 gap-5">
          {SDG_INFO.map((sdg) => (
            <div key={sdg.id} className="card p-6 flex gap-4">
              <span className="font-mono text-2xl font-semibold text-moss shrink-0">{sdg.id}</span>
              <div>
                <p className="font-semibold text-ink mb-1">{sdg.title}</p>
                <p className="text-sm text-ink/60 leading-relaxed">{sdg.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="card p-6">
      <div className="w-10 h-10 rounded-card bg-moss-light text-moss flex items-center justify-center mb-4">
        <Icon className="w-5 h-5" />
      </div>
      <p className="font-display text-lg mb-1.5">{title}</p>
      <p className="text-sm text-ink/60 leading-relaxed">{desc}</p>
    </div>
  );
}
