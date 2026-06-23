import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function WeeklyTrendChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-sm text-ink/50 py-10 text-center">No activity in the last 7 days yet.</p>;
  }

  const chartData = data.map((d) => ({ date: d._id.slice(5), count: d.count }));

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#DAD4C2" vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#1C2620" }} axisLine={{ stroke: "#DAD4C2" }} tickLine={false} />
        <YAxis allowDecimals={false} tick={{ fontSize: 11, fontFamily: "IBM Plex Mono", fill: "#1C2620" }} axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{ background: "#FAF8F1", border: "1px solid #DAD4C2", borderRadius: 8, fontSize: 12, fontFamily: "IBM Plex Mono" }}
        />
        <Line type="monotone" dataKey="count" stroke="#3B5D45" strokeWidth={2.5} dot={{ fill: "#3B5D45", r: 3 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
