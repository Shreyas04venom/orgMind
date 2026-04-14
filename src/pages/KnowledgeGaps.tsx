import { AlertTriangle, Sparkles } from "lucide-react";
import { useKnowledgeGaps, type KnowledgeGapRow } from "@/hooks/useLiveData";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";

export default function KnowledgeGaps() {
  const { data: knowledgeGaps = [], isLoading } = useKnowledgeGaps();
  const radarData = [
    { subject: "Critical", count: knowledgeGaps.filter((g: KnowledgeGapRow) => g.severity === "Critical").length, fullMark: 100 },
    { subject: "High", count: knowledgeGaps.filter((g: KnowledgeGapRow) => g.severity === "High").length, fullMark: 100 },
    { subject: "Medium", count: knowledgeGaps.filter((g: KnowledgeGapRow) => g.severity === "Medium").length, fullMark: 100 },
    { subject: "Low", count: knowledgeGaps.filter((g: KnowledgeGapRow) => g.severity === "Low").length, fullMark: 100 },
  ];
  const recommendations = knowledgeGaps
    .slice(0, 5)
    .map((gap: KnowledgeGapRow) => `Address "${gap.area ?? "Unknown gap"}" for ${gap.department ?? "Unknown department"}.`);
  const unansweredQueries = knowledgeGaps
    .slice(0, 4)
    .map((gap: KnowledgeGapRow) => ({ query: gap.area ?? "Unknown topic", count: Number(gap.query_count ?? 1) }));

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Knowledge Gap Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Identify and address knowledge gaps across your organization</p>
      </div>

      {isLoading && <div className="glass-card p-4 text-sm text-muted-foreground">Loading knowledge gaps...</div>}
      {!isLoading && knowledgeGaps.length === 0 && (
        <div className="glass-card p-4 text-sm text-muted-foreground">
          No knowledge gaps available. Confirm data exists in `knowledge_gaps` and RLS allows reads.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <div className="lg:col-span-2 glass-card p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">Department Knowledge Coverage</h2>
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(220,13%,91%)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "hsl(220,10%,46%)" }} />
              <PolarRadiusAxis angle={30} tick={false} axisLine={false} />
              <Radar name="Gap Count" dataKey="count" stroke="hsl(217,91%,60%)" fill="hsl(217,91%,60%)" fillOpacity={0.15} strokeWidth={2} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* AI Recommendations */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">AI Recommendations</h2>
          </div>
          <div className="space-y-2.5">
            {recommendations.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="p-3 rounded-lg bg-primary/5 border border-primary/10 text-xs text-foreground leading-relaxed">
                {r}
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Missing SOP Alerts */}
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h2 className="text-base font-semibold text-foreground">Knowledge Gap Alerts</h2>
          </div>
          <div className="space-y-3">
            {knowledgeGaps.map((gap: KnowledgeGapRow, i: number) => (
              <motion.div key={gap.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="p-3 rounded-lg border border-border">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="text-sm font-medium text-foreground">{gap.area}</h4>
                  <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                    gap.severity === "Critical" ? "bg-destructive/10 text-destructive" :
                    gap.severity === "High" ? "bg-warning/10 text-warning" :
                    "bg-info/10 text-info"
                  }`}>{gap.severity}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{gap.description}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{gap.department}</span>
                  <span>Last updated: {gap.lastUpdated}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Unanswered Queries */}
        <div className="glass-card p-5">
          <h2 className="text-base font-semibold text-foreground mb-4">Repeated Unanswered Queries</h2>
          <div className="space-y-2.5">
            {unansweredQueries.map((q, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="flex-1">
                  <p className="text-sm text-foreground">{q.query}</p>
                </div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-destructive/10 text-destructive">{q.count}×</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-warning/5 border border-warning/20">
            <p className="text-xs text-muted-foreground">
              <strong className="text-warning">Insight:</strong> These queries represent knowledge that employees are actively seeking but cannot find. Creating documentation for these topics could save an estimated 6 hours/week.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
