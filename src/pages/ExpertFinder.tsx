import { useState } from "react";
import { Search, X, MapPin, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from "recharts";
import { useExperts, type ExpertRow } from "@/hooks/useLiveData";

export default function ExpertFinder() {
  const { data: experts = [], isLoading } = useExperts();
  const departments = ["All", ...new Set(experts.map((e: ExpertRow) => e.department).filter(Boolean))];
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");
  const [selectedExpert, setSelectedExpert] = useState<ExpertRow | null>(null);

  const filtered = experts.filter((e) => {
    const matchSearch =
      (e.name || "").toLowerCase().includes(search.toLowerCase()) ||
      (Array.isArray(e.skills) ? e.skills : []).some((s: string) => (s || "").toLowerCase().includes(search.toLowerCase()));
    const matchDept = dept === "All" || e.department === dept;
    return matchSearch && matchDept;
  });

  const getRadarData = (expert: ExpertRow) =>
    (Array.isArray(expert.skills) ? expert.skills : []).map((s: string, i: number) => ({ skill: s, value: 95 - i * 8, fullMark: 100 }));

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Expert Finder</h1>
        <p className="text-sm text-muted-foreground mt-1">Discover internal subject matter experts across your organization</p>
      </div>

      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or skill..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-secondary rounded-lg outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {departments.map((d) => (
            <button key={d} onClick={() => setDept(d)}
              className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                dept === d ? "gradient-bg text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}>{d}</button>
          ))}
        </div>
      </div>

      {isLoading && <div className="glass-card p-4 text-sm text-muted-foreground">Loading experts...</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((expert, i) => (
          <motion.div key={expert.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedExpert(expert)}
            className="glass-card-hover p-5 cursor-pointer">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center text-sm font-bold text-primary-foreground flex-shrink-0">
                {expert.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-foreground">{expert.name}</h3>
                  <span className={`w-2 h-2 rounded-full ${expert.available ? "bg-success" : "bg-muted-foreground"}`} />
                </div>
                <p className="text-xs text-muted-foreground">{expert.role}</p>
                <p className="text-xs text-muted-foreground">{expert.department}</p>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-warning/10 text-warning text-xs font-semibold">
                <Star className="w-3 h-3" /> {expert.score}
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {(Array.isArray(expert.skills) ? expert.skills : []).map((s: string) => (
                <span key={s} className="px-2 py-0.5 text-xs rounded-md bg-primary/5 text-primary border border-primary/10">{s}</span>
              ))}
            </div>
            <div className="text-xs text-muted-foreground">
              Projects: {(Array.isArray(expert.projects) ? expert.projects : []).join(", ")}
            </div>
          </motion.div>
        ))}
      </div>
      {!isLoading && filtered.length === 0 && (
        <div className="glass-card p-4 text-sm text-muted-foreground">
          No experts found. Verify the `experts` table contains data and role policies permit this user to read it.
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedExpert && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedExpert(null)}>
            <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
              className="bg-card rounded-2xl shadow-xl max-w-md w-full p-6 border border-border" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-sm font-bold text-primary-foreground">{selectedExpert.avatar}</div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground">{selectedExpert.name}</h2>
                    <p className="text-sm text-muted-foreground">{selectedExpert.role} · {selectedExpert.department}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedExpert(null)} className="p-1 rounded-lg hover:bg-secondary"><X className="w-4 h-4 text-muted-foreground" /></button>
              </div>

              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={getRadarData(selectedExpert)}>
                  <PolarGrid stroke="hsl(220,13%,91%)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: "hsl(220,10%,46%)" }} />
                  <PolarRadiusAxis tick={false} axisLine={false} />
                  <Radar dataKey="value" stroke="hsl(217,91%,60%)" fill="hsl(217,91%,60%)" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>

              <div className="space-y-3 mt-4">
                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Projects</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(selectedExpert.projects) ? selectedExpert.projects : []).map((p: string) => (
                      <span key={p} className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-foreground">{p}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className={`w-2.5 h-2.5 rounded-full ${selectedExpert.available ? "bg-success" : "bg-muted-foreground"}`} />
                  <span className="text-foreground">{selectedExpert.available ? "Available" : "Busy"}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
