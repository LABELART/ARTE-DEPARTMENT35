export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      access_cycles: {
        Row: {
          artist_name: string | null
          cover_image_url: string | null
          created_at: string
          current_phase: Database["public"]["Enums"]["access_cycle_phase"]
          download_link: string | null
          end_date: string
          id: string
          is_active: boolean
          preview_link: string | null
          start_date: string
          title: string
          updated_at: string
        }
        Insert: {
          artist_name?: string | null
          cover_image_url?: string | null
          created_at?: string
          current_phase?: Database["public"]["Enums"]["access_cycle_phase"]
          download_link?: string | null
          end_date: string
          id?: string
          is_active?: boolean
          preview_link?: string | null
          start_date: string
          title: string
          updated_at?: string
        }
        Update: {
          artist_name?: string | null
          cover_image_url?: string | null
          created_at?: string
          current_phase?: Database["public"]["Enums"]["access_cycle_phase"]
          download_link?: string | null
          end_date?: string
          id?: string
          is_active?: boolean
          preview_link?: string | null
          start_date?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      artist_broadcasts: {
        Row: {
          artist_name: string
          created_at: string
          expires_at: string | null
          id: string
          is_visible: boolean
          message: string
        }
        Insert: {
          artist_name: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_visible?: boolean
          message: string
        }
        Update: {
          artist_name?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_visible?: boolean
          message?: string
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          subject: Database["public"]["Enums"]["contact_subject"]
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          subject?: Database["public"]["Enums"]["contact_subject"]
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          subject?: Database["public"]["Enums"]["contact_subject"]
        }
        Relationships: []
      }
      demo_intake_status: {
        Row: {
          id: string
          is_open: boolean
          next_intake_date: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          is_open?: boolean
          next_intake_date?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          is_open?: boolean
          next_intake_date?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      demo_submissions: {
        Row: {
          agreed_original_work: boolean
          artist_name: string
          created_at: string
          description: string | null
          email: string
          id: string
          private_link: string
          status: Database["public"]["Enums"]["submission_status"]
        }
        Insert: {
          agreed_original_work?: boolean
          artist_name: string
          created_at?: string
          description?: string | null
          email: string
          id?: string
          private_link: string
          status?: Database["public"]["Enums"]["submission_status"]
        }
        Update: {
          agreed_original_work?: boolean
          artist_name?: string
          created_at?: string
          description?: string | null
          email?: string
          id?: string
          private_link?: string
          status?: Database["public"]["Enums"]["submission_status"]
        }
        Relationships: []
      }
      early_access_list: {
        Row: {
          agreed_terms: boolean
          country: string | null
          created_at: string
          cycle_id: string | null
          email: string
          id: string
          user_type: Database["public"]["Enums"]["user_type"]
        }
        Insert: {
          agreed_terms?: boolean
          country?: string | null
          created_at?: string
          cycle_id?: string | null
          email: string
          id?: string
          user_type?: Database["public"]["Enums"]["user_type"]
        }
        Update: {
          agreed_terms?: boolean
          country?: string | null
          created_at?: string
          cycle_id?: string | null
          email?: string
          id?: string
          user_type?: Database["public"]["Enums"]["user_type"]
        }
        Relationships: [
          {
            foreignKeyName: "early_access_list_cycle_id_fkey"
            columns: ["cycle_id"]
            isOneToOne: false
            referencedRelation: "access_cycles"
            referencedColumns: ["id"]
          },
        ]
      }
      inner_moments: {
        Row: {
          country: string
          created_at: string
          first_name: string
          id: string
          is_approved: boolean
          message: string
        }
        Insert: {
          country: string
          created_at?: string
          first_name: string
          id?: string
          is_approved?: boolean
          message: string
        }
        Update: {
          country?: string
          created_at?: string
          first_name?: string
          id?: string
          is_approved?: boolean
          message?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      access_cycle_phase:
        | "preview_signal"
        | "early_access"
        | "download_window"
        | "closed"
      contact_subject: "general" | "releases" | "partnerships"
      submission_status: "pending" | "reviewed" | "accepted" | "rejected"
      user_type: "dj" | "fan" | "unknown"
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
    Enums: {
      access_cycle_phase: [
        "preview_signal",
        "early_access",
        "download_window",
        "closed",
      ],
      contact_subject: ["general", "releases", "partnerships"],
      submission_status: ["pending", "reviewed", "accepted", "rejected"],
      user_type: ["dj", "fan", "unknown"],
    },
  },
} as const
