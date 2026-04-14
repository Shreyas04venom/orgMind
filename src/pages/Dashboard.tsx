import { Clock, Search, GitBranch, AlertTriangle, Timer, BarChart3, Sparkles } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";
import { useAuditLogs, useDashboardMetrics, useExperts, useKnowledgeGaps, type AuditLogRow, type DashboardMetricRow, type ExpertRow } from "@/hooks/useLiveData";

const kpiIcons = [Timer, BarChart3, GitBranch, AlertTriangle];

export default function Dashboard() {
  const { data: metrics = [], isLoading: metricsLoading } = useDashboardMetrics();
  const { data: auditLogs = [] } = useAuditLogs();
  const { data: experts = [] } = useExperts();
  const { data: gaps = [] } = useKnowledgeGaps();

  const latestMetrics = metrics[0] ?? {};
  const dashboardKpis = [
    { title: "Search Time Saved", value: `${latestMetrics.search_time_saved ?? 0} hrs`, change: `${latestMetrics.search_time_saved_change ?? 0}%`, trend: "up" as const },
    { title: "Knowledge Reuse Rate", value: `${latestMetrics.knowledge_reuse_rate ?? 0}%`, change: `${latestMetrics.knowledge_reuse_rate_change ?? 0}%`, trend: "up" as const },
    { title: "Decisions Retrieved", value: `${latestMetrics.decisions_retrieved ?? 0}`, change: `${latestMetrics.decisions_retrieved_change ?? 0}%`, trend: "up" as const },
    { title: "Knowledge Gaps Detected", value: `${gaps.length}`, change: `${latestMetrics.gaps_change ?? 0}`, trend: "down" as const },
  ];

  const trendData = metrics
    .slice(0, 6)
    .reverse()
    .map((m: DashboardMetricRow, idx: number) => ({
      month: m.month ?? `M${idx + 1}`,
      searches: Number(m.searches ?? 0),
      decisions: Number(m.decisions ?? 0),
      gaps: Number(m.gaps ?? 0),
    }));

  const activityTimeline = auditLogs.slice(0, 6).map((a: AuditLogRow, idx: number) => ({
    id: a.id ?? idx,
    user: a.user ?? "System",
    action: a.action ?? "updated",
    target: a.entity ?? "record",
    time: a.date ?? a.created_at ?? "recently",
    type: "decision",
  }));

  const grouped = experts.reduce((acc: Record<string, number[]>, e: ExpertRow) => {
    const dept = e.department ?? "Unknown";
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push(Number(e.score ?? 0));
    return acc;
  }, {});
  const departmentUsage = Object.entries(grouped).map(([name, scores]) => ({
    name,
    usage: Math.round(scores.reduce((n, cur) => n + cur, 0) / Math.max(scores.length, 1)),
  }));

  const aiInsights = (Array.isArray(latestMetrics.ai_insights) ? latestMetrics.ai_insights : []).slice(0, 3);

  return (
    <div className="space-y-6 max-w-[1400px]">
      {metricsLoading && <div className="glass-card p-4 text-sm text-muted-foreground">Loading dashboard metrics...</div>}
      {!metricsLoading && metrics.length === 0 && (
        <div className="glass-card p-4 text-sm text-muted-foreground">
          No dashboard metrics found. Populate `dashboard_metrics` or verify read permissions.
        </div>
      )}
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Your organizational intelligence at a glance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dashboardKpis.map((kpi, i) => (
          <KpiCard key={kpi.title} {...kpi} icon={kpiIcons[i]} delay={i * 0.1} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Chart */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass-card p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">Knowledge Usage Trends</h2>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="searchGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="decisionGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(262, 83%, 58%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220,13%,91%)", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }} />
              <Area type="monotone" dataKey="searches" stroke="hsl(217, 91%, 60%)" fill="url(#searchGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="decisions" stroke="hsl(262, 83%, 58%)" fill="url(#decisionGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-6 mt-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="w-3 h-3 rounded-full bg-primary" /> Searches</div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><span className="w-3 h-3 rounded-full bg-accent" /> Decisions</div>
          </div>
        </motion.div>

        {/* AI Insights */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">AI Insights</h2>
          </div>
          <div className="space-y-3">
            {aiInsights.map((insight) => (
              <div key={insight.id} className="p-3 rounded-lg bg-secondary/50 border border-border">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    insight.priority === "high" ? "bg-destructive" : insight.priority === "medium" ? "bg-warning" : "bg-success"
                  }`} />
                  <span className="text-sm font-medium text-foreground">{insight.title}</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Timeline */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">Recent Activity</h2>
          </div>
          <div className="space-y-3">
            {activityTimeline.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-semibold ${
                  item.type === "search" ? "bg-primary/10 text-primary" :
                  item.type === "decision" ? "bg-accent/10 text-accent" :
                  item.type === "gap" ? "bg-warning/10 text-warning" :
                  item.type === "draft" ? "bg-success/10 text-success" :
                  "bg-info/10 text-info"
                }`}>
                  {item.type === "search" ? <Search className="w-3.5 h-3.5" /> :
                   item.type === "decision" ? <GitBranch className="w-3.5 h-3.5" /> :
                   <AlertTriangle className="w-3.5 h-3.5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">
                    <span className="font-medium">{item.user}</span>{" "}
                    <span className="text-muted-foreground">{item.action}</span>{" "}
                    <span className="font-medium">{item.target}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Department Heatmap */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">Department Usage</h2>
          <div className="space-y-2.5">
            {departmentUsage.map((dept) => (
              <div key={dept.name}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-foreground">{dept.name}</span>
                  <span className="text-muted-foreground font-mono text-xs">{dept.usage}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${dept.usage}%` }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="h-full rounded-full"
                    style={{
                      background: dept.usage > 80 ? "hsl(217, 91%, 60%)" :
                                  dept.usage > 60 ? "hsl(262, 83%, 58%)" :
                                  "hsl(220, 10%, 46%)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
