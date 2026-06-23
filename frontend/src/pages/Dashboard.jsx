import React from "react";
import { ScanLine, Layers, TrendingUp, Percent } from "lucide-react";
import StatsCard from "../components/dashboard/StatsCard";
import CategoryPieChart from "../components/dashboard/CategoryPieChart";
import WeeklyTrendChart from "../components/dashboard/WeeklyTrendChart";
import TipsCarousel from "../components/dashboard/TipsCarousel";
import Loader from "../components/common/Loader";
import CategoryBadge from "../components/classification/CategoryBadge";
import useFetch from "../hooks/useFetch";
import { getDashboardStats, getSustainabilityTips } from "../services/dashboardService";

export default function Dashboard() {
  const { data: stats, loading, error } = useFetch(getDashboardStats, []);
  const { data: tipsData } = useFetch(getSustainabilityTips, []);

  if (loading) return <Loader label="Loading your dashboard" />;
  if (error) return <p className="text-center py-20 text-clay">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <p className="label-eyebrow mb-2">Your activity</p>
      <h1 className="text-3xl mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard icon={ScanLine} label="Total scans" value={stats.totalScans} accent="moss" />
        <StatsCard icon={Layers} label="Categories found" value={stats.categoryBreakdown.length} accent="stream" />
        <StatsCard icon={Percent} label="Avg. confidence" value={`${Math.round(stats.avgConfidence * 100)}%`} accent="gold" />
        <StatsCard icon={TrendingUp} label="Scans this week" value={stats.weeklyTrend.reduce((s, d) => s + d.count, 0)} accent="clay" />
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-5">
          <div className="card p-5">
            <p className="label-eyebrow mb-3">Category breakdown</p>
            <CategoryPieChart data={stats.categoryBreakdown} />
          </div>
          <div className="card p-5">
            <p className="label-eyebrow mb-3">Last 7 days</p>
            <WeeklyTrendChart data={stats.weeklyTrend} />
          </div>

          <div className="card p-5 sm:col-span-2">
            <p className="label-eyebrow mb-3">Recent activity</p>
            {stats.recentLogs.length === 0 ? (
              <p className="text-sm text-ink/45 py-4 text-center">No scans yet.</p>
            ) : (
              <div className="flex flex-col divide-y divide-mist">
                {stats.recentLogs.map((log) => (
                  <div key={log._id} className="flex items-center justify-between py-3">
                    <CategoryBadge category={log.category} />
                    <span className="font-mono text-xs text-ink/45">
                      {new Date(log.createdAt).toLocaleDateString()} · {Math.round(log.confidenceScore * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <TipsCarousel tips={tipsData?.tips} />
      </div>
    </div>
  );
}
