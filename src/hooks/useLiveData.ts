import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import type { PostgrestError } from "@supabase/supabase-js";

export type DecisionRow = Tables<"decisions">;
export type ExpertRow = Tables<"experts">;
export type KnowledgeGapRow = Tables<"knowledge_gaps">;
export type ConnectorRow = Tables<"connectors">;
export type AuditLogRow = Tables<"audit_logs">;
export type DashboardMetricRow = Tables<"dashboard_metrics">;

const shouldSoftFail = (error: PostgrestError | null) =>
  Boolean(error && ["42P01", "42703", "42501"].includes(error.code));

const softFail = <T>(featureName: string, error: PostgrestError | null): T[] => {
  console.warn(`${featureName}: falling back to empty state`, error?.message);
  return [];
};

export function useDecisions() {
  return useQuery({
    queryKey: ["decisions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("decisions").select("*").order("date", { ascending: false });
      if (error) {
        if (shouldSoftFail(error)) return softFail<DecisionRow>("decisions", error);
        throw error;
      }
      return (data ?? []) as DecisionRow[];
    },
  });
}

export function useExperts() {
  return useQuery({
    queryKey: ["experts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("experts").select("*").order("score", { ascending: false });
      if (error) {
        if (shouldSoftFail(error)) return softFail<ExpertRow>("experts", error);
        throw error;
      }
      return (data ?? []) as ExpertRow[];
    },
  });
}

export function useKnowledgeGaps() {
  return useQuery({
    queryKey: ["knowledge-gaps"],
    queryFn: async () => {
      const { data, error } = await supabase.from("knowledge_gaps").select("*").order("created_at", { ascending: false });
      if (error) {
        if (shouldSoftFail(error)) return softFail<KnowledgeGapRow>("knowledge_gaps", error);
        throw error;
      }
      return (data ?? []) as KnowledgeGapRow[];
    },
  });
}

export function useConnectors() {
  return useQuery({
    queryKey: ["connectors"],
    queryFn: async () => {
      const { data, error } = await supabase.from("connectors").select("*").order("name", { ascending: true });
      if (error) {
        if (shouldSoftFail(error)) return softFail<ConnectorRow>("connectors", error);
        throw error;
      }
      return (data ?? []) as ConnectorRow[];
    },
  });
}

export function useAuditLogs() {
  return useQuery({
    queryKey: ["audit-logs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("audit_logs").select("*").order("created_at", { ascending: false });
      if (error) {
        if (shouldSoftFail(error)) return softFail<AuditLogRow>("audit_logs", error);
        throw error;
      }
      return (data ?? []) as AuditLogRow[];
    },
  });
}

export function useDashboardMetrics() {
  return useQuery({
    queryKey: ["dashboard-metrics"],
    queryFn: async () => {
      const { data, error } = await supabase.from("dashboard_metrics").select("*").order("created_at", { ascending: false }).limit(24);
      if (error) {
        if (shouldSoftFail(error)) return softFail<DashboardMetricRow>("dashboard_metrics", error);
        throw error;
      }
      return (data ?? []) as DashboardMetricRow[];
    },
  });
}
