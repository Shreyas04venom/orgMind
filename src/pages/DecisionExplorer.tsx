import { useState } from "react";
import { Search, Filter, Calendar, X, FileText, Users, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useDecisions, type DecisionRow } from "@/hooks/useLiveData";

const departments = ["All", "Engineering", "Sales", "HR", "Marketing", "Legal", "Product"];

export default function DecisionExplorer() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const { data: decisions = [], isLoading } = useDecisions();
  const [selectedDecision, setSelectedDecision] = useState<DecisionRow | null>(null);

  const filtered = decisions.filter((d) => {
    const matchSearch = d.title.toLowerCase().includes(search.toLowerCase());
    const matchDept = department === "All" || d.department === department;
    return matchSearch && matchDept;
  });

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Decision Explorer</h1>
        <p className="text-sm text-muted-foreground mt-1">Browse and analyze historical organizational decisions</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search decisions..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-secondary rounded-lg outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30" />
        </div>
        <div className="flex gap-2">
          {departments.map((d) => (
            <button key={d} onClick={() => setDepartment(d)}
              className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                department === d ? "gradient-bg text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}>{d}</button>
          ))}
        </div>
      </div>

      {isLoading && <div className="glass-card p-4 text-sm text-muted-foreground">Loading decisions...</div>}

      {/* Decision Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((d, i) => (
          <motion.div key={d.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedDecision(d)}
            className="glass-card-hover p-5 cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">{d.title}</h3>
              <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${
                d.status === "Implemented" ? "bg-success/10 text-success" :
                d.status === "In Progress" ? "bg-warning/10 text-warning" :
                "bg-info/10 text-info"
              }`}>{d.status}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{d.rationale}</p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{d.date}</span>
              <span className="flex items-center gap-1"><Filter className="w-3 h-3" />{d.department}</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{Array.isArray(d.stakeholders) ? d.stakeholders.length : 0}</span>
              <span className="ml-auto font-mono text-xs px-2 py-0.5 rounded bg-primary/5 text-primary">{Math.round((d.confidence ?? 0) * 100)}%</span>
            </div>
          </motion.div>
        ))}
      </div>
      {!isLoading && filtered.length === 0 && (
        <div className="glass-card p-4 text-sm text-muted-foreground">
          No decisions found. Check whether the `decisions` table has records and your RLS policies allow reads.
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedDecision && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDecision(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-card rounded-2xl shadow-xl max-w-lg w-full p-6 border border-border" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">{selectedDecision.title}</h2>
                <button onClick={() => setSelectedDecision(null)} className="p-1 rounded-lg hover:bg-secondary"><X className="w-4 h-4 text-muted-foreground" /></button>
              </div>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <span className={`px-2.5 py-1 text-xs rounded-full font-medium ${
                    selectedDecision.status === "Implemented" ? "bg-success/10 text-success" :
                    selectedDecision.status === "In Progress" ? "bg-warning/10 text-warning" : "bg-info/10 text-info"
                  }`}>{selectedDecision.status}</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-secondary text-muted-foreground">{selectedDecision.department}</span>
                  <span className="px-2.5 py-1 text-xs rounded-full bg-primary/5 text-primary font-mono">{Math.round((selectedDecision.confidence ?? 0) * 100)}% confidence</span>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Why This Decision?</h4>
                  <p className="text-sm text-foreground">{selectedDecision.rationale}</p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Stakeholders</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {(Array.isArray(selectedDecision.stakeholders) ? selectedDecision.stakeholders : []).map((s: string) => (
                      <span key={s} className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-foreground">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Timeline</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" /> Decision made on {selectedDecision.date}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Linked Documents</h4>
                  <div className="space-y-1.5">
                    {["Decision Brief", "Impact Analysis", "Meeting Notes"].map((doc) => (
                      <div key={doc} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/50 text-sm text-foreground cursor-pointer hover:bg-secondary transition-colors">
                        <FileText className="w-3.5 h-3.5 text-primary" /> {doc}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
