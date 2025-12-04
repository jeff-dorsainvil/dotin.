export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      challenge_interests: {
        Row: {
          challenge_id: string
          interest_id: string
        }
        Insert: {
          challenge_id: string
          interest_id: string
        }
        Update: {
          challenge_id?: string
          interest_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "challenge_interests_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "challenge_interests_interest_id_fkey"
            columns: ["interest_id"]
            isOneToOne: false
            referencedRelation: "interests"
            referencedColumns: ["id"]
          },
        ]
      }
      challenges: {
        Row: {
          challenge_type: string | null
          created_at: string | null
          creator_id: string | null
          description: string | null
          end_date: string | null
          frequency: string | null
          id: string
          metadata: Json | null
          participant_count: number | null
          rules: string | null
          start_date: string | null
          status: string | null
          title: string
          visibility: string | null
        }
        Insert: {
          challenge_type?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          end_date?: string | null
          frequency?: string | null
          id?: string
          metadata?: Json | null
          participant_count?: number | null
          rules?: string | null
          start_date?: string | null
          status?: string | null
          title: string
          visibility?: string | null
        }
        Update: {
          challenge_type?: string | null
          created_at?: string | null
          creator_id?: string | null
          description?: string | null
          end_date?: string | null
          frequency?: string | null
          id?: string
          metadata?: Json | null
          participant_count?: number | null
          rules?: string | null
          start_date?: string | null
          status?: string | null
          title?: string
          visibility?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "challenges_creator_id_fkey"
            columns: ["creator_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      entry_comments: {
        Row: {
          content: string
          created_at: string
          entry_id: string
          id: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          entry_id: string
          id?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          entry_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entry_comments_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "progress_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      entry_likes: {
        Row: {
          created_at: string
          entry_id: string
          id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          entry_id: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          entry_id?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entry_likes_entry_id_fkey"
            columns: ["entry_id"]
            isOneToOne: false
            referencedRelation: "progress_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      habit_logs: {
        Row: {
          completed_at: string
          created_at: string
          habit_id: string
          id: string
          user_id: string
        }
        Insert: {
          completed_at: string
          created_at?: string
          habit_id: string
          id?: string
          user_id?: string
        }
        Update: {
          completed_at?: string
          created_at?: string
          habit_id?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      habits: {
        Row: {
          created_at: string
          frequency: string
          id: string
          name: string
          user_id: string
        }
        Insert: {
          created_at?: string
          frequency: string
          id?: string
          name: string
          user_id?: string
        }
        Update: {
          created_at?: string
          frequency?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      interests: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          name: string
          popularity: number | null
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name: string
          popularity?: number | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          name?: string
          popularity?: number | null
        }
        Relationships: []
      }
      progress_entries: {
        Row: {
          challenge_id: string | null
          created_at: string | null
          entry_date: string
          id: string
          media_urls: Json | null
          metadata: Json | null
          mood: string | null
          notes: string | null
          privacy: string
          user_id: string | null
        }
        Insert: {
          challenge_id?: string | null
          created_at?: string | null
          entry_date: string
          id?: string
          media_urls?: Json | null
          metadata?: Json | null
          mood?: string | null
          notes?: string | null
          privacy?: string
          user_id?: string | null
        }
        Update: {
          challenge_id?: string | null
          created_at?: string | null
          entry_date?: string
          id?: string
          media_urls?: Json | null
          metadata?: Json | null
          mood?: string | null
          notes?: string | null
          privacy?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "progress_entries_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "progress_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_challenges: {
        Row: {
          challenge_id: string
          completion_rate: number | null
          current_streak: number | null
          joined_at: string | null
          status: string | null
          total_check_ins: number | null
          user_id: string
        }
        Insert: {
          challenge_id: string
          completion_rate?: number | null
          current_streak?: number | null
          joined_at?: string | null
          status?: string | null
          total_check_ins?: number | null
          user_id: string
        }
        Update: {
          challenge_id?: string
          completion_rate?: number | null
          current_streak?: number | null
          joined_at?: string | null
          status?: string | null
          total_check_ins?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_challenges_challenge_id_fkey"
            columns: ["challenge_id"]
            isOneToOne: false
            referencedRelation: "challenges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_challenges_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_friends: {
        Row: {
          created_at: string | null
          friend_groups: string[] | null
          friend_id: string
          friend_tags: string[] | null
          friendship_level: number | null
          friendship_score: number | null
          initiated_by: string | null
          last_interaction_at: string | null
          last_interaction_type: string | null
          notes: string | null
          status: Database["public"]["Enums"]["friend_status_type"] | null
          total_interactions: number | null
          updated_at: string | null
          user_id: string
          visibility_level:
            | Database["public"]["Enums"]["visibility_level_type"]
            | null
          visibility_settings: Json | null
        }
        Insert: {
          created_at?: string | null
          friend_groups?: string[] | null
          friend_id: string
          friend_tags?: string[] | null
          friendship_level?: number | null
          friendship_score?: number | null
          initiated_by?: string | null
          last_interaction_at?: string | null
          last_interaction_type?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["friend_status_type"] | null
          total_interactions?: number | null
          updated_at?: string | null
          user_id: string
          visibility_level?:
            | Database["public"]["Enums"]["visibility_level_type"]
            | null
          visibility_settings?: Json | null
        }
        Update: {
          created_at?: string | null
          friend_groups?: string[] | null
          friend_id?: string
          friend_tags?: string[] | null
          friendship_level?: number | null
          friendship_score?: number | null
          initiated_by?: string | null
          last_interaction_at?: string | null
          last_interaction_type?: string | null
          notes?: string | null
          status?: Database["public"]["Enums"]["friend_status_type"] | null
          total_interactions?: number | null
          updated_at?: string | null
          user_id?: string
          visibility_level?:
            | Database["public"]["Enums"]["visibility_level_type"]
            | null
          visibility_settings?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "user_friends_friend_id_fkey"
            columns: ["friend_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_friends_initiated_by_fkey"
            columns: ["initiated_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_friends_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_interests: {
        Row: {
          added_at: string | null
          interest_id: string
          user_id: string
        }
        Insert: {
          added_at?: string | null
          interest_id: string
          user_id: string
        }
        Update: {
          added_at?: string | null
          interest_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_interests_interest_id_fkey"
            columns: ["interest_id"]
            isOneToOne: false
            referencedRelation: "interests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_interests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      user_recommendations: {
        Row: {
          accepted: boolean | null
          accepted_at: string | null
          content: Json
          created_at: string | null
          id: string
          reason: string | null
          recommendation_type: string
          user_id: string | null
          viewed: boolean | null
        }
        Insert: {
          accepted?: boolean | null
          accepted_at?: string | null
          content: Json
          created_at?: string | null
          id?: string
          reason?: string | null
          recommendation_type: string
          user_id?: string | null
          viewed?: boolean | null
        }
        Update: {
          accepted?: boolean | null
          accepted_at?: string | null
          content?: Json
          created_at?: string | null
          id?: string
          reason?: string | null
          recommendation_type?: string
          user_id?: string | null
          viewed?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "user_recommendations_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      users: {
        Row: {
          account_visibility: string | null
          active: boolean | null
          ai_preferences: Json | null
          behavior_patterns: Json | null
          created_at: string | null
          default_challenge_privacy: string | null
          display_name: string | null
          email: string
          id: string
          last_login_at: string | null
          metrics: Json | null
          notification_preferences: Json | null
          profile_complete: boolean | null
          profile_picture_url: string | null
          skipped_interests: boolean | null
          success_metrics: Json | null
          username: string
        }
        Insert: {
          account_visibility?: string | null
          active?: boolean | null
          ai_preferences?: Json | null
          behavior_patterns?: Json | null
          created_at?: string | null
          default_challenge_privacy?: string | null
          display_name?: string | null
          email: string
          id?: string
          last_login_at?: string | null
          metrics?: Json | null
          notification_preferences?: Json | null
          profile_complete?: boolean | null
          profile_picture_url?: string | null
          skipped_interests?: boolean | null
          success_metrics?: Json | null
          username: string
        }
        Update: {
          account_visibility?: string | null
          active?: boolean | null
          ai_preferences?: Json | null
          behavior_patterns?: Json | null
          created_at?: string | null
          default_challenge_privacy?: string | null
          display_name?: string | null
          email?: string
          id?: string
          last_login_at?: string | null
          metrics?: Json | null
          notification_preferences?: Json | null
          profile_complete?: boolean | null
          profile_picture_url?: string | null
          skipped_interests?: boolean | null
          success_metrics?: Json | null
          username?: string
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
      friend_status_type:
        | "pending"
        | "accepted"
        | "rejected"
        | "blocked"
        | "muted"
      visibility_level_type: "all" | "some" | "none"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
