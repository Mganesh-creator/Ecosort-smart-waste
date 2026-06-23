// Central source of truth for category visuals + codes.
// Mirrors the backend's WasteLog category enum exactly.
export const CATEGORIES = {
  Plastic: { code: "PLA", color: "#2F6E8C", bg: "#DCEAF0", stream: "Dry Recyclable" },
  Paper: { code: "PAP", color: "#C99A3D", bg: "#F4E8CC", stream: "Dry Recyclable" },
  Glass: { code: "GLA", color: "#4F8F7B", bg: "#DCEEE7", stream: "Dry Recyclable" },
  Metal: { code: "MET", color: "#6B7280", bg: "#E5E7EB", stream: "Dry Recyclable" },
  Organic: { code: "ORG", color: "#6E4A2E", bg: "#E8DDD2", stream: "Wet / Compost" },
  "E-Waste": { code: "EWA", color: "#B5552A", bg: "#F3E2D6", stream: "Hazardous / Special" },
};

export const CATEGORY_LIST = Object.keys(CATEGORIES);

export const SDG_INFO = [
  {
    id: 12,
    title: "Responsible Consumption & Production",
    blurb: "Helping individuals sort waste correctly reduces contamination in recycling streams and keeps reusable materials in circulation.",
  },
  {
    id: 13,
    title: "Climate Action",
    blurb: "Correct organic waste diversion cuts landfill methane, and correct e-waste handling prevents toxic environmental release.",
  },
];
