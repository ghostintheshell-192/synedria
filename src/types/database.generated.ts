export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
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
  public: {
    Tables: {
      certifications: {
        Row: {
          category: Database["public"]["Enums"]["certification_category"]
          code: string | null
          created_at: string
          id: string
          is_active: boolean
          issuer_id: string
          name: string
          official_url: string | null
          slug: string
          updated_at: string
        }
        Insert: {
          category: Database["public"]["Enums"]["certification_category"]
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          issuer_id: string
          name: string
          official_url?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          category?: Database["public"]["Enums"]["certification_category"]
          code?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          issuer_id?: string
          name?: string
          official_url?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "certifications_issuer_id_fkey"
            columns: ["issuer_id"]
            isOneToOne: false
            referencedRelation: "issuers"
            referencedColumns: ["id"]
          },
        ]
      }
      check_in_attendees: {
        Row: {
          check_in_id: string
          id: string
          user_id: string | null
        }
        Insert: {
          check_in_id: string
          id?: string
          user_id?: string | null
        }
        Update: {
          check_in_id?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "check_in_attendees_check_in_id_fkey"
            columns: ["check_in_id"]
            isOneToOne: false
            referencedRelation: "check_ins"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "check_in_attendees_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      check_ins: {
        Row: {
          created_at: string
          created_by: string | null
          duration: number | null
          group_id: string
          id: string
          location: string | null
          meeting_date: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          duration?: number | null
          group_id: string
          id?: string
          location?: string | null
          meeting_date: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          duration?: number | null
          group_id?: string
          id?: string
          location?: string | null
          meeting_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "check_ins_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "check_ins_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          group_id: string
          id: string
          joined_at: string
          personal_objective: string | null
          role: Database["public"]["Enums"]["group_role"]
          user_id: string
        }
        Insert: {
          group_id: string
          id?: string
          joined_at?: string
          personal_objective?: string | null
          role?: Database["public"]["Enums"]["group_role"]
          user_id: string
        }
        Update: {
          group_id?: string
          id?: string
          joined_at?: string
          personal_objective?: string | null
          role?: Database["public"]["Enums"]["group_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          certification_id: string | null
          city: string
          climate: string | null
          created_at: string
          created_by: string | null
          deadline: string | null
          description: string | null
          entry_mode: Database["public"]["Enums"]["group_entry_mode"]
          expected_attendance: string | null
          id: string
          is_indexable: boolean
          meeting_place: string | null
          name: string | null
          objective: string | null
          preferred_format: Database["public"]["Enums"]["preferred_format"]
          progress_mode: Database["public"]["Enums"]["progress_mode"]
          roadmap_url: string | null
          skill_tag: string
          slug: string
          status: Database["public"]["Enums"]["group_status"]
          study_mode: string | null
          updated_at: string
        }
        Insert: {
          certification_id?: string | null
          city: string
          climate?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          description?: string | null
          entry_mode?: Database["public"]["Enums"]["group_entry_mode"]
          expected_attendance?: string | null
          id?: string
          is_indexable?: boolean
          meeting_place?: string | null
          name?: string | null
          objective?: string | null
          preferred_format: Database["public"]["Enums"]["preferred_format"]
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          roadmap_url?: string | null
          skill_tag: string
          slug: string
          status?: Database["public"]["Enums"]["group_status"]
          study_mode?: string | null
          updated_at?: string
        }
        Update: {
          certification_id?: string | null
          city?: string
          climate?: string | null
          created_at?: string
          created_by?: string | null
          deadline?: string | null
          description?: string | null
          entry_mode?: Database["public"]["Enums"]["group_entry_mode"]
          expected_attendance?: string | null
          id?: string
          is_indexable?: boolean
          meeting_place?: string | null
          name?: string | null
          objective?: string | null
          preferred_format?: Database["public"]["Enums"]["preferred_format"]
          progress_mode?: Database["public"]["Enums"]["progress_mode"]
          roadmap_url?: string | null
          skill_tag?: string
          slug?: string
          status?: Database["public"]["Enums"]["group_status"]
          study_mode?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "groups_certification_id_fkey"
            columns: ["certification_id"]
            isOneToOne: false
            referencedRelation: "certifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "groups_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      issuers: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          slug: string
          updated_at: string
          website_url: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name: string
          slug: string
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          slug?: string
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      join_requests: {
        Row: {
          applicant_id: string
          created_at: string
          group_id: string
          id: string
          intro_message: string | null
          personal_objective: string
          resolved_at: string | null
          resolved_by: string | null
          status: Database["public"]["Enums"]["join_request_status"]
        }
        Insert: {
          applicant_id: string
          created_at?: string
          group_id: string
          id?: string
          intro_message?: string | null
          personal_objective: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["join_request_status"]
        }
        Update: {
          applicant_id?: string
          created_at?: string
          group_id?: string
          id?: string
          intro_message?: string | null
          personal_objective?: string
          resolved_at?: string | null
          resolved_by?: string | null
          status?: Database["public"]["Enums"]["join_request_status"]
        }
        Relationships: [
          {
            foreignKeyName: "join_requests_applicant_id_fkey"
            columns: ["applicant_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "join_requests_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "join_requests_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          availability: Json | null
          avatar_url: string | null
          city: string | null
          created_at: string
          display_name: string
          id: string
          is_public_profile: boolean
          preferred_format:
            | Database["public"]["Enums"]["preferred_format"]
            | null
          preferred_locale: string | null
          updated_at: string
        }
        Insert: {
          availability?: Json | null
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          display_name: string
          id: string
          is_public_profile?: boolean
          preferred_format?:
            | Database["public"]["Enums"]["preferred_format"]
            | null
          preferred_locale?: string | null
          updated_at?: string
        }
        Update: {
          availability?: Json | null
          avatar_url?: string | null
          city?: string | null
          created_at?: string
          display_name?: string
          id?: string
          is_public_profile?: boolean
          preferred_format?:
            | Database["public"]["Enums"]["preferred_format"]
            | null
          preferred_locale?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      progress_updates: {
        Row: {
          content: string
          created_at: string
          group_id: string
          id: string
          is_public: boolean
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          group_id: string
          id?: string
          is_public?: boolean
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          group_id?: string
          id?: string
          is_public?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "progress_updates_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progress_updates_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_skills: {
        Row: {
          created_at: string
          goal: string | null
          id: string
          intention: Database["public"]["Enums"]["skill_intention"]
          level: Database["public"]["Enums"]["skill_level"]
          skill_name: string
          user_id: string
        }
        Insert: {
          created_at?: string
          goal?: string | null
          id?: string
          intention: Database["public"]["Enums"]["skill_intention"]
          level: Database["public"]["Enums"]["skill_level"]
          skill_name: string
          user_id: string
        }
        Update: {
          created_at?: string
          goal?: string | null
          id?: string
          intention?: Database["public"]["Enums"]["skill_intention"]
          level?: Database["public"]["Enums"]["skill_level"]
          skill_name?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_skills_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      certification_category:
        | "cloud"
        | "networking"
        | "security"
        | "data"
        | "devops"
        | "development"
        | "systems"
        | "project_management"
      group_entry_mode: "approval" | "open"
      group_role: "referent" | "member"
      group_status: "open" | "closed"
      join_request_status: "pending" | "approved" | "rejected" | "expired"
      preferred_format: "in_person" | "hybrid" | "online"
      progress_mode: "accumulation" | "deadline" | "both"
      skill_intention: "learn" | "teach" | "collaborate"
      skill_level: "beginner" | "intermediate" | "advanced"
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
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      certification_category: [
        "cloud",
        "networking",
        "security",
        "data",
        "devops",
        "development",
        "systems",
        "project_management",
      ],
      group_entry_mode: ["approval", "open"],
      group_role: ["referent", "member"],
      group_status: ["open", "closed"],
      join_request_status: ["pending", "approved", "rejected", "expired"],
      preferred_format: ["in_person", "hybrid", "online"],
      progress_mode: ["accumulation", "deadline", "both"],
      skill_intention: ["learn", "teach", "collaborate"],
      skill_level: ["beginner", "intermediate", "advanced"],
    },
  },
} as const

