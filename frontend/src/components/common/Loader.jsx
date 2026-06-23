import React from "react";

export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="w-9 h-9 border-2 border-mist border-t-moss rounded-full animate-spin" />
      <p className="label-eyebrow">{label}</p>
    </div>
  );
}
