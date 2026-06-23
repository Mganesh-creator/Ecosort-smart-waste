import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { CATEGORIES } from "../../utils/constants";

export default function CategoryPieChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-sm text-ink/50 py-10 text-center">No scans yet — classify a waste item to see your breakdown.</p>;
  }

  const chartData = data.map((d) => ({ name: d._id, value: d.count }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
          {chartData.map((entry, i) => (
            <Cell key={i} fill={CATEGORIES[entry.name]?.color || "#999"} stroke="none" />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ background: "#FAF8F1", border: "1px solid #DAD4C2", borderRadius: 8, fontSize: 12, fontFamily: "IBM Plex Mono" }}
        />
        <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
