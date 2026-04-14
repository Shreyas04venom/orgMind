export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          id: string
          created_at: string | null
          date: string | null
          user: string | null
          action: string | null
          entity: string | null
          docs: number | null
          duration: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          date?: string | null
          user?: string | null
          action?: string | null
          entity?: string | null
          docs?: number | null
          duration?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          date?: string | null
          user?: string | null
          action?: string | null
          entity?: string | null
          docs?: number | null
          duration?: string | null
        }
      }
      connectors: {
        Row: {
          id: string
          name: string
          icon: string | null
          status: string | null
          lastSync: string | null
          docs: number | null
        }
        Insert: {
          id?: string
          name: string
          icon?: string | null
          status?: string | null
          lastSync?: string | null
          docs?: number | null
        }
        Update: {
          id?: string
          name?: string
          icon?: string | null
          status?: string | null
          lastSync?: string | null
          docs?: number | null
        }
      }
      dashboard_metrics: {
        Row: {
          id: string
          created_at: string | null
          month: string | null
          searches: number | null
          decisions: number | null
          gaps: number | null
          search_time_saved: number | null
          search_time_saved_change: number | null
          knowledge_reuse_rate: number | null
          knowledge_reuse_rate_change: number | null
          decisions_retrieved: number | null
          decisions_retrieved_change: number | null
          gaps_change: number | null
          ai_insights: Json | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          month?: string | null
          searches?: number | null
          decisions?: number | null
          gaps?: number | null
          search_time_saved?: number | null
          search_time_saved_change?: number | null
          knowledge_reuse_rate?: number | null
          knowledge_reuse_rate_change?: number | null
          decisions_retrieved?: number | null
          decisions_retrieved_change?: number | null
          gaps_change?: number | null
          ai_insights?: Json | null
        }
        Update: {
          id?: string
          created_at?: string | null
          month?: string | null
          searches?: number | null
          decisions?: number | null
          gaps?: number | null
          search_time_saved?: number | null
          search_time_saved_change?: number | null
          knowledge_reuse_rate?: number | null
          knowledge_reuse_rate_change?: number | null
          decisions_retrieved?: number | null
          decisions_retrieved_change?: number | null
          gaps_change?: number | null
          ai_insights?: Json | null
        }
      }
      decisions: {
        Row: {
          id: string
          title: string
          date: string | null
          department: string | null
          confidence: number | null
          stakeholders: string[] | null
          status: string | null
          rationale: string | null
        }
        Insert: {
          id?: string
          title: string
          date?: string | null
          department?: string | null
          confidence?: number | null
          stakeholders?: string[] | null
          status?: string | null
          rationale?: string | null
        }
        Update: {
          id?: string
          title?: string
          date?: string | null
          department?: string | null
          confidence?: number | null
          stakeholders?: string[] | null
          status?: string | null
          rationale?: string | null
        }
      }
      experts: {
        Row: {
          id: string
          name: string
          role: string | null
          department: string | null
          skills: string[] | null
          score: number | null
          projects: string[] | null
          available: boolean | null
          avatar: string | null
          email: string | null
          status: string | null
          lastActive: string | null
        }
        Insert: {
          id?: string
          name: string
          role?: string | null
          department?: string | null
          skills?: string[] | null
          score?: number | null
          projects?: string[] | null
          available?: boolean | null
          avatar?: string | null
          email?: string | null
          status?: string | null
          lastActive?: string | null
        }
        Update: {
          id?: string
          name?: string
          role?: string | null
          department?: string | null
          skills?: string[] | null
          score?: number | null
          projects?: string[] | null
          available?: boolean | null
          avatar?: string | null
          email?: string | null
          status?: string | null
          lastActive?: string | null
        }
      }
      knowledge_gaps: {
        Row: {
          id: string
          created_at: string | null
          area: string | null
          department: string | null
          severity: string | null
          description: string | null
          lastUpdated: string | null
          query_count: number | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          area?: string | null
          department?: string | null
          severity?: string | null
          description?: string | null
          lastUpdated?: string | null
          query_count?: number | null
        }
        Update: {
          id?: string
          created_at?: string | null
          area?: string | null
          department?: string | null
          severity?: string | null
          description?: string | null
          lastUpdated?: string | null
          query_count?: number | null
        }
      }
      profiles: {
        Row: {
          id: string
          role: string | null
          full_name: string | null
          org_id: string | null
          created_at: string | null
        }
        Insert: {
          id: string
          role?: string | null
          full_name?: string | null
          org_id?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          role?: string | null
          full_name?: string | null
          org_id?: string | null
          created_at?: string | null
        }
      }
      search_history: {
        Row: {
          id: string
          created_at: string | null
          query: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          query?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          query?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      draft_generate: {
        Args: {
          template?: string
          tone?: string
          prompt?: string
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
