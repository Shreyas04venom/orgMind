import { useState } from "react";
import { Search, Sparkles, ThumbsUp, ThumbsDown, Clock, FileText, ArrowRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";

interface SearchResult {
  answer: string;
  confidence: number;
  sources: { title: string; department: string; type: string; date: string }[];
  relatedDocs: { title: string; relevance: number }[];
}

interface SearchHistoryRow {
  query: string | null;
}

export default function KnowledgeSearch() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const { toast } = useToast();
  const { data: searchSuggestions = [] } = useQuery({
    queryKey: ["search-suggestions"],
    queryFn: async () => {
      const { data } = await supabase
        .from("search_history")
        .select("query")
        .order("created_at", { ascending: false })
        .limit(5);
      return Array.isArray(data) ? (data as SearchHistoryRow[]).map((row) => row.query).filter(Boolean) as string[] : [];
    },
  });

  const handleSearch = async (q?: string) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setQuery(searchQuery);
    setHistory((h) => [searchQuery, ...h.filter((x) => x !== searchQuery)].slice(0, 10));
    setLoading(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("knowledge-search", {
        body: { query: searchQuery },
      });

      if (error) throw error;
      setResult(data as SearchResult);
    } catch (err: any) {
      console.error(err);
      toast({
        title: "Search failed",
        description: err.message || "Could not get AI response. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Knowledge Search</h1>
        <p className="text-sm text-muted-foreground mt-1">Ask questions in natural language to find organizational knowledge</p>
      </div>

      {/* Search Bar */}
      <div className="glass-card p-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Ask anything about your organization..."
            className="w-full pl-12 pr-28 py-3.5 text-sm sm:text-base bg-secondary rounded-xl border-none outline-none text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 transition-shadow"
          />
          <button
            onClick={() => handleSearch()}
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 gradient-bg px-4 py-2 rounded-lg text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Search"}
          </button>
        </div>
        {!result && !loading && (
          <div className="flex flex-wrap gap-2 mt-3">
            {searchSuggestions.map((s) => (
              <button key={s} onClick={() => handleSearch(s)} className="text-xs px-3 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/20 hover:bg-primary/10 transition-colors">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-8 flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Searching organizational knowledge with AI...</p>
        </motion.div>
      )}

      <AnimatePresence>
        {result && !loading && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Main Answer */}
            <div className="lg:col-span-3 space-y-4">
              <div className="glass-card p-4 sm:p-6">
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">AI-Generated Answer</span>
                  <span className="ml-auto px-2.5 py-0.5 text-xs font-medium rounded-full bg-success/10 text-success">
                    {Math.round(result.confidence * 100)}% confidence
                  </span>
                </div>
                <div className="prose prose-sm max-w-none text-foreground">
                  {result.answer.split("\n").map((line, i) => (
                    <p key={i} className="mb-2 text-sm leading-relaxed">
                      {line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
                    </p>
                  ))}
                </div>
                <div className="flex items-center gap-3 mt-6 pt-4 border-t border-border">
                  <span className="text-xs text-muted-foreground">Was this helpful?</span>
                  <button className="p-1.5 rounded-lg hover:bg-success/10 text-muted-foreground hover:text-success transition-colors"><ThumbsUp className="w-4 h-4" /></button>
                  <button className="p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"><ThumbsDown className="w-4 h-4" /></button>
                </div>
              </div>

              {result.sources.length > 0 && (
                <div className="glass-card p-4 sm:p-5">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Sources & Citations</h3>
                  <div className="space-y-2">
                    {result.sources.map((src, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group">
                        <FileText className="w-4 h-4 text-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground">{src.title}</p>
                          <p className="text-xs text-muted-foreground">{src.department} · {src.type} · {src.date}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors hidden sm:block" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {result.relatedDocs.length > 0 && (
                <div className="glass-card p-4">
                  <h3 className="text-sm font-semibold text-foreground mb-3">Related Documents</h3>
                  <div className="space-y-2">
                    {result.relatedDocs.map((doc, i) => (
                      <div key={i} className="p-2.5 rounded-lg bg-secondary/50 cursor-pointer hover:bg-secondary transition-colors">
                        <p className="text-sm text-foreground">{doc.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{Math.round(doc.relevance * 100)}% relevant</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {history.length > 0 && (
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <h3 className="text-sm font-semibold text-foreground">Recent Queries</h3>
                  </div>
                  <div className="space-y-1.5">
                    {history.slice(0, 5).map((h, i) => (
                      <button key={i} onClick={() => handleSearch(h)} className="w-full text-left text-xs text-muted-foreground hover:text-foreground p-1.5 rounded hover:bg-secondary transition-colors truncate">
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
