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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      cra_achievements: {
        Row: {
          created_at: string
          criteria_type: string
          criteria_value: number
          description: string
          icon: string
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          criteria_type: string
          criteria_value?: number
          description: string
          icon?: string
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          criteria_type?: string
          criteria_value?: number
          description?: string
          icon?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      cra_activity_sessions: {
        Row: {
          completed: boolean
          created_at: string
          feedback: string | null
          id: string
          points_earned: number
          session_date: string
          strategy_id: string
        }
        Insert: {
          completed?: boolean
          created_at?: string
          feedback?: string | null
          id?: string
          points_earned?: number
          session_date?: string
          strategy_id: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          feedback?: string | null
          id?: string
          points_earned?: number
          session_date?: string
          strategy_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_activity_sessions_strategy_id_fkey"
            columns: ["strategy_id"]
            isOneToOne: false
            referencedRelation: "cra_engagement_strategies"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_calendar_activities: {
        Row: {
          calendar_event_id: string
          created_at: string
          description: string | null
          duration: number | null
          id: string
          instructions: string[] | null
          learning_styles: string[] | null
          materials: string[] | null
          quartile: string
          title: string
          updated_at: string
        }
        Insert: {
          calendar_event_id: string
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          instructions?: string[] | null
          learning_styles?: string[] | null
          materials?: string[] | null
          quartile: string
          title: string
          updated_at?: string
        }
        Update: {
          calendar_event_id?: string
          created_at?: string
          description?: string | null
          duration?: number | null
          id?: string
          instructions?: string[] | null
          learning_styles?: string[] | null
          materials?: string[] | null
          quartile?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_calendar_activities_calendar_event_id_fkey"
            columns: ["calendar_event_id"]
            isOneToOne: false
            referencedRelation: "cra_pacing_calendar"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_engagement_strategies: {
        Row: {
          created_at: string
          description: string
          difficulty: string
          duration: number
          gamification_points: number | null
          icon: string
          id: string
          instructions: string[]
          is_custom: boolean
          materials: string[] | null
          target_learning_styles: string[]
          title: string
          type: string
        }
        Insert: {
          created_at?: string
          description: string
          difficulty?: string
          duration: number
          gamification_points?: number | null
          icon?: string
          id?: string
          instructions?: string[]
          is_custom?: boolean
          materials?: string[] | null
          target_learning_styles?: string[]
          title: string
          type: string
        }
        Update: {
          created_at?: string
          description?: string
          difficulty?: string
          duration?: number
          gamification_points?: number | null
          icon?: string
          id?: string
          instructions?: string[]
          is_custom?: boolean
          materials?: string[] | null
          target_learning_styles?: string[]
          title?: string
          type?: string
        }
        Relationships: []
      }
      cra_event_strategies: {
        Row: {
          event_id: string
          id: string
          quartile: string
          strategy_id: string
        }
        Insert: {
          event_id: string
          id?: string
          quartile?: string
          strategy_id: string
        }
        Update: {
          event_id?: string
          id?: string
          quartile?: string
          strategy_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_event_strategies_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "cra_pacing_calendar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cra_event_strategies_strategy_id_fkey"
            columns: ["strategy_id"]
            isOneToOne: false
            referencedRelation: "cra_engagement_strategies"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_event_target_students: {
        Row: {
          event_id: string
          id: string
          student_id: string
        }
        Insert: {
          event_id: string
          id?: string
          student_id: string
        }
        Update: {
          event_id?: string
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_event_target_students_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "cra_pacing_calendar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cra_event_target_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "cra_students"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_pacing_calendar: {
        Row: {
          completed: boolean
          created_at: string
          description: string | null
          end_time: string | null
          event_date: string
          google_calendar_event_id: string | null
          id: string
          start_time: string | null
          strategy_type: string | null
          title: string
          topic: string
          unit: string | null
          updated_at: string
        }
        Insert: {
          completed?: boolean
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date: string
          google_calendar_event_id?: string | null
          id?: string
          start_time?: string | null
          strategy_type?: string | null
          title: string
          topic: string
          unit?: string | null
          updated_at?: string
        }
        Update: {
          completed?: boolean
          created_at?: string
          description?: string | null
          end_time?: string | null
          event_date?: string
          google_calendar_event_id?: string | null
          id?: string
          start_time?: string | null
          strategy_type?: string | null
          title?: string
          topic?: string
          unit?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      cra_resources: {
        Row: {
          created_at: string
          description: string | null
          file_path: string | null
          grade_levels: number[] | null
          id: string
          title: string
          topics: string[] | null
          type: string
          url: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          file_path?: string | null
          grade_levels?: number[] | null
          id?: string
          title: string
          topics?: string[] | null
          type: string
          url?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          file_path?: string | null
          grade_levels?: number[] | null
          id?: string
          title?: string
          topics?: string[] | null
          type?: string
          url?: string | null
        }
        Relationships: []
      }
      cra_reward_claims: {
        Row: {
          claimed_at: string
          fulfilled: boolean
          fulfilled_at: string | null
          id: string
          reward_id: string
          student_id: string
        }
        Insert: {
          claimed_at?: string
          fulfilled?: boolean
          fulfilled_at?: string | null
          id?: string
          reward_id: string
          student_id: string
        }
        Update: {
          claimed_at?: string
          fulfilled?: boolean
          fulfilled_at?: string | null
          id?: string
          reward_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_reward_claims_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "cra_rewards"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cra_reward_claims_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "cra_students"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_rewards: {
        Row: {
          created_at: string
          description: string | null
          icon: string
          id: string
          is_active: boolean
          name: string
          points_cost: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name: string
          points_cost: number
        }
        Update: {
          created_at?: string
          description?: string | null
          icon?: string
          id?: string
          is_active?: boolean
          name?: string
          points_cost?: number
        }
        Relationships: []
      }
      cra_session_students: {
        Row: {
          id: string
          individual_points: number | null
          session_id: string
          student_id: string
        }
        Insert: {
          id?: string
          individual_points?: number | null
          session_id: string
          student_id: string
        }
        Update: {
          id?: string
          individual_points?: number | null
          session_id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_session_students_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "cra_activity_sessions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cra_session_students_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "cra_students"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_standard_units: {
        Row: {
          created_at: string
          description: string
          grade: number
          id: string
          standard_id: string
          state: string
          title: string
        }
        Insert: {
          created_at?: string
          description: string
          grade: number
          id?: string
          standard_id: string
          state?: string
          title: string
        }
        Update: {
          created_at?: string
          description?: string
          grade?: number
          id?: string
          standard_id?: string
          state?: string
          title?: string
        }
        Relationships: []
      }
      cra_student_achievements: {
        Row: {
          achievement_id: string
          earned_at: string
          id: string
          student_id: string
        }
        Insert: {
          achievement_id: string
          earned_at?: string
          id?: string
          student_id: string
        }
        Update: {
          achievement_id?: string
          earned_at?: string
          id?: string
          student_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_student_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "cra_achievements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cra_student_achievements_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: false
            referencedRelation: "cra_students"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_student_points: {
        Row: {
          current_streak: number
          id: string
          longest_streak: number
          student_id: string
          total_points: number
          updated_at: string
        }
        Insert: {
          current_streak?: number
          id?: string
          longest_streak?: number
          student_id: string
          total_points?: number
          updated_at?: string
        }
        Update: {
          current_streak?: number
          id?: string
          longest_streak?: number
          student_id?: string
          total_points?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cra_student_points_student_id_fkey"
            columns: ["student_id"]
            isOneToOne: true
            referencedRelation: "cra_students"
            referencedColumns: ["id"]
          },
        ]
      }
      cra_students: {
        Row: {
          avatar_url: string | null
          created_at: string
          engagement_score: number
          grade: number
          id: string
          learning_styles: string[]
          name: string
          notes: string | null
          performance_level: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          engagement_score?: number
          grade: number
          id?: string
          learning_styles?: string[]
          name: string
          notes?: string | null
          performance_level?: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          engagement_score?: number
          grade?: number
          id?: string
          learning_styles?: string[]
          name?: string
          notes?: string | null
          performance_level?: string
          updated_at?: string
        }
        Relationships: []
      }
      pla_articles_newsletters: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_active: boolean
          newsletter_id: string
          summary_en: string | null
          summary_es: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          newsletter_id: string
          summary_en?: string | null
          summary_es?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_active?: boolean
          newsletter_id?: string
          summary_en?: string | null
          summary_es?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_articles_newsletters_newsletter_id"
            columns: ["newsletter_id"]
            isOneToOne: false
            referencedRelation: "pla_newsletters"
            referencedColumns: ["id"]
          },
        ]
      }
      pla_conversion_events: {
        Row: {
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          session_id: string
          visitor_id: string
        }
        Insert: {
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          session_id: string
          visitor_id: string
        }
        Update: {
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          session_id?: string
          visitor_id?: string
        }
        Relationships: []
      }
      pla_data_rights_rate_limit: {
        Row: {
          email: string
          id: string
          last_request: string
          request_count: number | null
          window_start: string
        }
        Insert: {
          email: string
          id?: string
          last_request?: string
          request_count?: number | null
          window_start?: string
        }
        Update: {
          email?: string
          id?: string
          last_request?: string
          request_count?: number | null
          window_start?: string
        }
        Relationships: []
      }
      pla_data_rights_requests: {
        Row: {
          created_at: string
          details: string | null
          email: string
          id: string
          request_type: string
          status: string
          updated_at: string
          verification_code: string | null
          verification_expires_at: string | null
        }
        Insert: {
          created_at?: string
          details?: string | null
          email: string
          id?: string
          request_type: string
          status?: string
          updated_at?: string
          verification_code?: string | null
          verification_expires_at?: string | null
        }
        Update: {
          created_at?: string
          details?: string | null
          email?: string
          id?: string
          request_type?: string
          status?: string
          updated_at?: string
          verification_code?: string | null
          verification_expires_at?: string | null
        }
        Relationships: []
      }
      pla_donations: {
        Row: {
          amount: number
          created_at: string
          currency: string
          donor_email: string | null
          donor_message: string | null
          donor_name: string | null
          id: string
          meta_data: Json | null
          payment_id: string | null
          payment_provider: string
          status: string
          subscription_id: string | null
          type: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          donor_email?: string | null
          donor_message?: string | null
          donor_name?: string | null
          id?: string
          meta_data?: Json | null
          payment_id?: string | null
          payment_provider?: string
          status?: string
          subscription_id?: string | null
          type: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          donor_email?: string | null
          donor_message?: string | null
          donor_name?: string | null
          id?: string
          meta_data?: Json | null
          payment_id?: string | null
          payment_provider?: string
          status?: string
          subscription_id?: string | null
          type?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      pla_newsletter_sends: {
        Row: {
          created_at: string
          email_address: string
          id: string
          newsletter_id: string
          sent_at: string
        }
        Insert: {
          created_at?: string
          email_address: string
          id?: string
          newsletter_id: string
          sent_at?: string
        }
        Update: {
          created_at?: string
          email_address?: string
          id?: string
          newsletter_id?: string
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "pla_newsletter_sends_newsletter_id_fkey"
            columns: ["newsletter_id"]
            isOneToOne: false
            referencedRelation: "pla_newsletters"
            referencedColumns: ["id"]
          },
        ]
      }
      pla_newsletters: {
        Row: {
          created_at: string
          file_path: string
          file_size: number
          filename: string
          id: string
          sent_count: number | null
          updated_at: string
          upload_date: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          file_path: string
          file_size: number
          filename: string
          id?: string
          sent_count?: number | null
          updated_at?: string
          upload_date?: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_path?: string
          file_size?: number
          filename?: string
          id?: string
          sent_count?: number | null
          updated_at?: string
          upload_date?: string
          uploaded_by?: string | null
        }
        Relationships: []
      }
      pla_page_views: {
        Row: {
          created_at: string
          device_type: string | null
          id: string
          page_path: string
          referrer: string | null
          session_id: string
          user_agent: string | null
          visitor_id: string
        }
        Insert: {
          created_at?: string
          device_type?: string | null
          id?: string
          page_path: string
          referrer?: string | null
          session_id: string
          user_agent?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          device_type?: string | null
          id?: string
          page_path?: string
          referrer?: string | null
          session_id?: string
          user_agent?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      pla_security_audit_log: {
        Row: {
          created_at: string
          email: string | null
          event_details: Json | null
          event_type: string
          id: string
          ip_address: string | null
          risk_level: string | null
          session_id: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          email?: string | null
          event_details?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          risk_level?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          event_details?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          risk_level?: string | null
          session_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      pla_subscribers: {
        Row: {
          confirmation_token: string
          created_at: string
          email: string
          id: string
          Source: string | null
          status: string
          unsubscribe_token: string
          updated_at: string
        }
        Insert: {
          confirmation_token: string
          created_at?: string
          email: string
          id?: string
          Source?: string | null
          status?: string
          unsubscribe_token: string
          updated_at?: string
        }
        Update: {
          confirmation_token?: string
          created_at?: string
          email?: string
          id?: string
          Source?: string | null
          status?: string
          unsubscribe_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      pla_user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"] | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"] | null
          user_id?: string
        }
        Relationships: []
      }
      pla_visitor_sessions: {
        Row: {
          city: string | null
          country: string | null
          end_time: string | null
          id: string
          initial_referrer: string | null
          region: string | null
          session_id: string
          start_time: string
          visitor_id: string
        }
        Insert: {
          city?: string | null
          country?: string | null
          end_time?: string | null
          id?: string
          initial_referrer?: string | null
          region?: string | null
          session_id: string
          start_time?: string
          visitor_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          end_time?: string | null
          id?: string
          initial_referrer?: string | null
          region?: string | null
          session_id?: string
          start_time?: string
          visitor_id?: string
        }
        Relationships: []
      }
      yaa_analytics_summary: {
        Row: {
          avg_session_duration: unknown
          bounce_rate: number | null
          browser_breakdown: Json | null
          conversion_events: Json | null
          conversion_rate: number | null
          created_at: string
          date: string
          device_breakdown: Json | null
          id: string
          new_visitors: number | null
          returning_visitors: number | null
          top_countries: Json | null
          top_pages: Json | null
          total_page_views: number | null
          total_sessions: number | null
          unique_visitors: number | null
          updated_at: string
        }
        Insert: {
          avg_session_duration?: unknown
          bounce_rate?: number | null
          browser_breakdown?: Json | null
          conversion_events?: Json | null
          conversion_rate?: number | null
          created_at?: string
          date: string
          device_breakdown?: Json | null
          id?: string
          new_visitors?: number | null
          returning_visitors?: number | null
          top_countries?: Json | null
          top_pages?: Json | null
          total_page_views?: number | null
          total_sessions?: number | null
          unique_visitors?: number | null
          updated_at?: string
        }
        Update: {
          avg_session_duration?: unknown
          bounce_rate?: number | null
          browser_breakdown?: Json | null
          conversion_events?: Json | null
          conversion_rate?: number | null
          created_at?: string
          date?: string
          device_breakdown?: Json | null
          id?: string
          new_visitors?: number | null
          returning_visitors?: number | null
          top_countries?: Json | null
          top_pages?: Json | null
          total_page_views?: number | null
          total_sessions?: number | null
          unique_visitors?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      yaa_conversion_events: {
        Row: {
          country: string | null
          created_at: string
          currency: string | null
          device_type: string | null
          event_data: Json | null
          event_type: string
          id: string
          page_path: string | null
          referrer: string | null
          session_id: string
          value: number | null
          visitor_id: string
        }
        Insert: {
          country?: string | null
          created_at?: string
          currency?: string | null
          device_type?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          page_path?: string | null
          referrer?: string | null
          session_id: string
          value?: number | null
          visitor_id: string
        }
        Update: {
          country?: string | null
          created_at?: string
          currency?: string | null
          device_type?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          page_path?: string | null
          referrer?: string | null
          session_id?: string
          value?: number | null
          visitor_id?: string
        }
        Relationships: []
      }
      yaa_donations: {
        Row: {
          amount: number
          created_at: string
          currency: string | null
          donation_type: string
          email: string | null
          id: string
          payment_id: string | null
          status: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string | null
          donation_type?: string
          email?: string | null
          id?: string
          payment_id?: string | null
          status?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string | null
          donation_type?: string
          email?: string | null
          id?: string
          payment_id?: string | null
          status?: string | null
        }
        Relationships: []
      }
      yaa_page_views: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          id: string
          ip_hash: string | null
          os: string | null
          page_path: string
          referrer: string | null
          screen_resolution: string | null
          session_id: string
          user_agent: string | null
          viewport_size: string | null
          visitor_id: string
        }
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          ip_hash?: string | null
          os?: string | null
          page_path: string
          referrer?: string | null
          screen_resolution?: string | null
          session_id: string
          user_agent?: string | null
          viewport_size?: string | null
          visitor_id: string
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          id?: string
          ip_hash?: string | null
          os?: string | null
          page_path?: string
          referrer?: string | null
          screen_resolution?: string | null
          session_id?: string
          user_agent?: string | null
          viewport_size?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      yaa_pet_photos: {
        Row: {
          created_at: string
          display_order: number
          id: string
          is_primary: boolean
          pet_id: string
          photo_url: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          is_primary?: boolean
          pet_id: string
          photo_url: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          is_primary?: boolean
          pet_id?: string
          photo_url?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "yaa_pet_photos_pet_id_fkey"
            columns: ["pet_id"]
            isOneToOne: false
            referencedRelation: "yaa_pets"
            referencedColumns: ["id"]
          },
        ]
      }
      yaa_pets: {
        Row: {
          ai_description: string | null
          breed: string
          created_at: string
          description: string | null
          fostered: boolean | null
          gender: string
          good_with_cats: boolean | null
          good_with_children: boolean | null
          good_with_dogs: boolean | null
          id: string
          location: string | null
          medical_notes: string | null
          name: string
          photos: string[] | null
          status: string | null
          sterilized: boolean | null
          updated_at: string
          vaccinated: boolean | null
          weight: number | null
        }
        Insert: {
          ai_description?: string | null
          breed: string
          created_at?: string
          description?: string | null
          fostered?: boolean | null
          gender: string
          good_with_cats?: boolean | null
          good_with_children?: boolean | null
          good_with_dogs?: boolean | null
          id?: string
          location?: string | null
          medical_notes?: string | null
          name: string
          photos?: string[] | null
          status?: string | null
          sterilized?: boolean | null
          updated_at?: string
          vaccinated?: boolean | null
          weight?: number | null
        }
        Update: {
          ai_description?: string | null
          breed?: string
          created_at?: string
          description?: string | null
          fostered?: boolean | null
          gender?: string
          good_with_cats?: boolean | null
          good_with_children?: boolean | null
          good_with_dogs?: boolean | null
          id?: string
          location?: string | null
          medical_notes?: string | null
          name?: string
          photos?: string[] | null
          status?: string | null
          sterilized?: boolean | null
          updated_at?: string
          vaccinated?: boolean | null
          weight?: number | null
        }
        Relationships: []
      }
      yaa_profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      yaa_subscribers: {
        Row: {
          active: boolean | null
          confirmation_token: string | null
          created_at: string
          email: string
          id: string
          subscribed_to: string
          unsubscribe_token: string | null
          verified: boolean | null
        }
        Insert: {
          active?: boolean | null
          confirmation_token?: string | null
          created_at?: string
          email: string
          id?: string
          subscribed_to?: string
          unsubscribe_token?: string | null
          verified?: boolean | null
        }
        Update: {
          active?: boolean | null
          confirmation_token?: string | null
          created_at?: string
          email?: string
          id?: string
          subscribed_to?: string
          unsubscribe_token?: string | null
          verified?: boolean | null
        }
        Relationships: []
      }
      yaa_user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["yaa_app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["yaa_app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["yaa_app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "yaa_user_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "yaa_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      yaa_visitor_sessions: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device_type: string | null
          end_time: string | null
          exit_page: string | null
          id: string
          is_active: boolean | null
          landing_page: string | null
          os: string | null
          page_count: number | null
          referrer: string | null
          session_id: string
          start_time: string
          updated_at: string
          visitor_id: string
        }
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          end_time?: string | null
          exit_page?: string | null
          id?: string
          is_active?: boolean | null
          landing_page?: string | null
          os?: string | null
          page_count?: number | null
          referrer?: string | null
          session_id: string
          start_time?: string
          updated_at?: string
          visitor_id: string
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device_type?: string | null
          end_time?: string | null
          exit_page?: string | null
          id?: string
          is_active?: boolean | null
          landing_page?: string | null
          os?: string | null
          page_count?: number | null
          referrer?: string | null
          session_id?: string
          start_time?: string
          updated_at?: string
          visitor_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: never; Returns: boolean }
      is_custom_admin: { Args: never; Returns: boolean }
      yaa_has_role: {
        Args: {
          _role: Database["public"]["Enums"]["yaa_app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      yaa_is_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      app_role: "admin" | "user"
      yaa_app_role: "admin" | "user"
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
      app_role: ["admin", "user"],
      yaa_app_role: ["admin", "user"],
    },
  },
} as const
