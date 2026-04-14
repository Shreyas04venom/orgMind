import { useState } from "react";
import { FileEdit, Copy, Download, Sparkles, Check } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const templates = ["SOP", "Memo", "Report", "Email", "Policy"];
const tones = ["Formal", "Neutral", "Concise"];

const improvements = [
  "Add a version history section for tracking changes",
  "Include an approval workflow with sign-off fields",
  "Add a glossary of terms for new employees",
  "Consider adding a visual flowchart for the process",
  "Include estimated completion times for each step",
];

export default function DraftingAssistant() {
  const [template, setTemplate] = useState("SOP");
  const [tone, setTone] = useState("Formal");
  const [prompt, setPrompt] = useState("");
  const [draft, setDraft] = useState("");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateDraft = async () => {
    setGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke("draft-generate", {
        body: { template, tone, prompt },
      });
      if (error) throw error;
      setDraft(data?.draft ?? "");
    } catch (err: any) {
      toast({
        title: "Draft generation failed",
        description: err?.message ?? "Unable to generate draft right now.",
        variant: "destructive",
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `${template.toLowerCase()}-draft.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-[1400px] space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Drafting Assistant</h1>
        <p className="text-sm text-muted-foreground mt-1">AI-powered document drafting with templates and tone controls</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
        <div className="space-y-4">
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Template</h3>
            <div className="space-y-1.5">
              {templates.map((t) => (
                <button key={t} onClick={() => setTemplate(t)}
                  className={`w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                    template === t ? "gradient-bg text-primary-foreground font-medium" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Tone / Style</h3>
            <div className="flex gap-2">
              {tones.map((t) => (
                <button key={t} onClick={() => setTone(t)}
                  className={`px-3 py-1.5 text-xs rounded-full font-medium transition-colors ${
                    tone === t ? "gradient-bg text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}>{t}</button>
              ))}
            </div>
          </div>
          <div className="glass-card p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Prompt</h3>
            <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you need..."
              className="w-full h-24 text-sm bg-secondary rounded-lg p-3 outline-none text-foreground placeholder:text-muted-foreground resize-none focus:ring-2 focus:ring-primary/30" />
            <button onClick={generateDraft}
              className="w-full mt-3 gradient-bg text-primary-foreground py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              {generating ? "Generating..." : "Generate Draft"}
            </button>
          </div>
        </div>

        {/* Draft Output */}
        <div className="lg:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileEdit className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold text-foreground">Draft Output</h3>
            </div>
            {draft && (
              <div className="flex gap-2">
                <button onClick={handleCopy} className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />} {copied ? "Copied" : "Copy"}
                </button>
                <button onClick={handleDownload} className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors">
                  <Download className="w-3 h-3" /> Export
                </button>
              </div>
            )}
          </div>
          {generating ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : draft ? (
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)}
              className="w-full h-[500px] text-sm bg-secondary/30 rounded-lg p-4 outline-none text-foreground font-mono leading-relaxed resize-none focus:ring-2 focus:ring-primary/30" />
          ) : (
            <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">
              Select a template and click "Generate Draft" to get started
            </div>
          )}
        </div>

        {/* Improvements */}
        <div className="glass-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Suggested Improvements</h3>
          </div>
          <div className="space-y-2">
            {improvements.map((imp, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                className="p-2.5 rounded-lg bg-secondary/50 text-xs text-muted-foreground leading-relaxed cursor-pointer hover:bg-secondary hover:text-foreground transition-colors">
                {imp}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
